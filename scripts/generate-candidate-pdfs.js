/**
 * Regenerate the candidate-only PDFs from src/system-design/candidatePackets.json.
 *
 *   npm run pdfs
 *
 * The JSON is the source of truth. Each file is the opening packet only:
 * scenario, starter prompt or architecture, incident log for brownfield,
 * constraints, and the ask. Solutions, rubrics, twists, and AI proposals
 * are not in these files.
 */
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const ROOT = path.join(__dirname, '..');
const SOURCE = path.join(ROOT, 'src/system-design/candidatePackets.json');
const OUT_DIR = path.join(ROOT, 'public/pdfs');

const BANNED = [
  'exactly-once',
  'exactly once',
  'lethal trifecta',
  'circuit breaker',
  'reconciler',
  'idempotency',
  'state machine',
  'per-run',
  'kill switch',
  'durable execution',
];

function loadPackets() {
  const packets = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
  if (!Array.isArray(packets) || packets.length !== 4) {
    throw new Error('Expected exactly 4 candidate packets');
  }
  return packets;
}

function assertNoSpoilers(packet) {
  const blob = JSON.stringify(packet).toLowerCase();
  BANNED.forEach((phrase) => {
    if (blob.includes(phrase)) {
      throw new Error(`${packet.slug} contains banned phrase "${phrase}"`);
    }
  });
  if (packet.format === 'Brownfield' && (!packet.incidents || packet.incidents.length < 3)) {
    throw new Error(`${packet.slug} is brownfield and needs an incident log`);
  }
  if (packet.format === 'Greenfield' && packet.incidents) {
    throw new Error(`${packet.slug} is greenfield and should not include an incident log`);
  }
  ['title', 'scenario', 'starterLead', 'ask'].forEach((key) => {
    if (!packet[key] || !String(packet[key]).trim()) {
      throw new Error(`${packet.slug} is missing ${key}`);
    }
  });
  if (!packet.starterPoints || packet.starterPoints.length < 3) {
    throw new Error(`${packet.slug} starter is too thin`);
  }
}

function sectionLabel(doc, label) {
  if (doc.y > doc.page.height - 140) doc.addPage();
  doc.moveDown(0.85);
  doc.font('Helvetica-Bold').fontSize(9).fillColor('#5d6840').text(label.toUpperCase(), { characterSpacing: 0.6 });
  doc.moveDown(0.28);
}

function bodyText(doc, text) {
  doc.font('Helvetica').fontSize(11).fillColor('#241f18').text(text, { lineGap: 3 });
}

function writePacket(packet) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'LETTER',
      margins: { top: 64, bottom: 72, left: 64, right: 64 },
      bufferPages: true,
      info: {
        Title: `${packet.title} (candidate packet)`,
        Author: 'Sharon Grossman',
        Subject: 'AI-era system design interview candidate packet',
      },
    });
    const file = path.join(OUT_DIR, `${packet.slug}.pdf`);
    const stream = fs.createWriteStream(file);
    doc.pipe(stream);

    doc.rect(0, 0, doc.page.width, 8).fill('#6d7a3a');
    doc.fillColor('#5d6840').font('Helvetica-Bold').fontSize(9).text(
      'CANDIDATE PACKET  |  AI-ERA SYSTEM DESIGN INTERVIEWS',
      64,
      36,
      { characterSpacing: 0.4 }
    );
    doc.moveDown(0.7);
    doc.fillColor('#1c1a16').font('Helvetica-Bold').fontSize(20).text(packet.title, { lineGap: 2 });
    doc.moveDown(0.35);
    doc.font('Helvetica').fontSize(10).fillColor('#5c574e').text(
      `${packet.format}  |  ${packet.difficulty}  |  ${packet.seniority}  |  ${packet.domain}  |  ${packet.timebox}`
    );
    doc.moveDown(0.25);
    doc.font('Helvetica-Oblique').fontSize(10).fillColor('#6a655c').text(
      'Invented practice scenario. Not based on any employer system. This file has no solution.'
    );

    sectionLabel(doc, 'Use case');
    bodyText(doc, packet.useCase);

    sectionLabel(doc, 'Scenario');
    bodyText(doc, packet.scenario);

    sectionLabel(doc, packet.starterTitle);
    bodyText(doc, packet.starterLead);
    doc.moveDown(0.35);
    packet.starterPoints.forEach((point, index) => {
      doc.font('Helvetica').fontSize(11).fillColor('#241f18').text(`${index + 1}.  ${point}`, { lineGap: 3 });
      doc.moveDown(0.18);
    });

    if (packet.incidents) {
      sectionLabel(doc, 'Incident log');
      packet.incidents.forEach((incident) => {
        if (doc.y > doc.page.height - 120) doc.addPage();
        doc.font('Helvetica-Bold').fontSize(11).fillColor('#3d4a28').text(incident.when);
        doc.moveDown(0.12);
        bodyText(doc, incident.text);
        doc.moveDown(0.35);
      });
    }

    sectionLabel(doc, 'Constraints');
    packet.constraints.forEach((line) => {
      doc.font('Helvetica').fontSize(11).fillColor('#241f18').text(`-  ${line}`, { lineGap: 2 });
      doc.moveDown(0.15);
    });

    sectionLabel(doc, 'The ask');
    bodyText(doc, packet.ask);

    doc.moveDown(1);
    doc.font('Helvetica-Oblique').fontSize(10).fillColor('#6a655c').text(
      'Stop here. Rubrics, worked solutions, and anything the interviewer says later are not part of this packet.'
    );

    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i += 1) {
      doc.switchToPage(i);
      const bottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc.font('Helvetica').fontSize(8).fillColor('#8a8478').text(
        `Sharon Grossman  |  Candidate packet  |  ${i + 1} of ${range.count}`,
        64,
        doc.page.height - 40,
        { width: doc.page.width - 128, align: 'left', lineBreak: false }
      );
      doc.page.margins.bottom = bottom;
    }

    doc.end();
    stream.on('finish', () => resolve(file));
    stream.on('error', reject);
  });
}

async function main() {
  const packets = loadPackets();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const packet of packets) {
    assertNoSpoilers(packet);
    const file = await writePacket(packet);
    const stat = fs.statSync(file);
    const header = fs.readFileSync(file).subarray(0, 5).toString('utf8');
    if (header !== '%PDF-' || stat.size < 2000) {
      throw new Error(`Bad PDF at ${file} (${stat.size} bytes, header ${header})`);
    }
    process.stdout.write(`${path.relative(ROOT, file)}  ${stat.size} bytes\n`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

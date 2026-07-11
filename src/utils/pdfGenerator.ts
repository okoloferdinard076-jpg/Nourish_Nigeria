/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { jsPDF } from 'jspdf';
import { UserProfile, MetricLog } from '../types';

export function generateHealthReportPDF(user: UserProfile, logs: MetricLog[], userEmail: string = '') {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageHeight = 297;
  const pageWidth = 210;
  const margin = 15;
  const contentWidth = pageWidth - (margin * 2);

  // Helper for footer
  const drawFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(220, 225, 220);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(115, 125, 120);
    
    // Left-aligned footer note
    doc.text('Nourish Health Tracker • Tailored Traditional West African Nutrition', margin, pageHeight - 10);
    
    // Right-aligned page number
    const pageStr = `Page ${pageNum} of ${totalPages}`;
    doc.text(pageStr, pageWidth - margin - doc.getTextWidth(pageStr), pageHeight - 10);
  };

  // ==========================================
  // PAGE 1: HEALTH SUMMARY & METRIC TRENDS
  // ==========================================

  // 1. Decorative Header Block
  doc.setFillColor(31, 92, 74); // Nourish Primary Forest Green (#1F5C4A)
  doc.rect(0, 0, pageWidth, 38, 'F');

  // Top header text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('NOURISH HEALTH', margin, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(200, 220, 212);
  doc.text('CLINICAL PROGRESS REPORT & METRIC TRENDS', margin, 24);

  // Golden accent strip
  doc.setFillColor(200, 158, 50); // Gold (#C89E32)
  doc.rect(0, 35, pageWidth, 3, 'F');

  // 2. User Profile Card Block
  doc.setTextColor(46, 48, 51); // Deep Charcoal
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('PATIENT PROFILE SUMMARY', margin, 50);

  // Profile fields background card
  doc.setFillColor(247, 248, 246); // Off-white cream
  doc.setDrawColor(230, 235, 232);
  doc.setLineWidth(0.3);
  doc.rect(margin, 54, contentWidth, 24, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(75, 85, 80);

  // Column 1
  doc.setFont('helvetica', 'bold');
  doc.text('Name:', margin + 5, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(user.name, margin + 20, 60);

  doc.setFont('helvetica', 'bold');
  doc.text('Age/Sex:', margin + 5, 66);
  doc.setFont('helvetica', 'normal');
  doc.text(`${user.age || 'N/A'} years / ${user.sex || 'N/A'}`, margin + 22, 66);

  doc.setFont('helvetica', 'bold');
  doc.text('Email:', margin + 5, 72);
  doc.setFont('helvetica', 'normal');
  doc.text(userEmail || 'ferdinardokolo@gmail.com', margin + 18, 72);

  // Column 2
  const todayStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.setFont('helvetica', 'bold');
  doc.text('Date Issued:', margin + 95, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(todayStr, margin + 118, 60);

  doc.setFont('helvetica', 'bold');
  doc.text('Country/State:', margin + 95, 66);
  doc.setFont('helvetica', 'normal');
  doc.text(`${user.country || 'Nigeria'}, ${user.state || 'Lagos'}`, margin + 122, 66);

  const conditionLabels = user.conditions && user.conditions.length > 0 && !user.conditions.includes('none')
    ? user.conditions.map(c => c === 'type-2-diabetes' ? 'Type 2 Diabetes' : 'Hypertension').join(' & ')
    : 'General Prevention';

  doc.setFont('helvetica', 'bold');
  doc.text('Target Plan:', margin + 95, 72);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(31, 92, 74); // Green highlight
  doc.text(conditionLabels, margin + 116, 72);

  // Reset standard text color
  doc.setTextColor(46, 48, 51);

  // Calculate Averages and statistics
  const validSugar = logs.filter(l => l.bloodSugar);
  const averageSugar = validSugar.length > 0
    ? Math.round(validSugar.reduce((acc, l) => acc + (l.bloodSugar || 0), 0) / validSugar.length)
    : null;

  const validBP = logs.filter(l => l.systolicBP && l.diastolicBP);
  const avgSystolic = validBP.length > 0
    ? Math.round(validBP.reduce((acc, l) => acc + (l.systolicBP || 0), 0) / validBP.length)
    : null;
  const avgDiastolic = validBP.length > 0
    ? Math.round(validBP.reduce((acc, l) => acc + (l.diastolicBP || 0), 0) / validBP.length)
    : null;

  const validWater = logs.filter(l => l.waterIntake !== undefined);
  const avgWater = validWater.length > 0
    ? parseFloat((validWater.reduce((acc, l) => acc + (l.waterIntake || 0), 0) / validWater.length).toFixed(1))
    : null;

  const validWeight = logs.filter(l => l.weight);
  const latestWeight = validWeight.length > 0 ? validWeight[0].weight : null;
  const initialWeight = validWeight.length > 0 ? validWeight[validWeight.length - 1].weight : null;
  const weightDiff = (latestWeight && initialWeight) ? parseFloat((latestWeight - initialWeight).toFixed(1)) : null;

  // 3. STATS BENTO GRID (Page 1)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(31, 92, 74);
  doc.text('METRIC PERFORMANCE SUMMARIES', margin, 87);

  // Set grid coordinates
  const gridY1 = 92;
  const gridHeight = 26;
  const gridW = 87;
  const gap = 6;
  const gridX1 = margin;
  const gridX2 = margin + gridW + gap;
  const gridY2 = gridY1 + gridHeight + gap;

  // Box 1: BLOOD SUGAR
  doc.setFillColor(242, 246, 244);
  doc.setDrawColor(220, 230, 225);
  doc.rect(gridX1, gridY1, gridW, gridHeight, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(115, 125, 120);
  doc.text('AVERAGE BLOOD GLUCOSE', gridX1 + 5, gridY1 + 5);
  if (averageSugar) {
    doc.setFontSize(20);
    doc.setTextColor(31, 92, 74);
    doc.text(`${averageSugar}`, gridX1 + 5, gridY1 + 15);
    doc.setFontSize(8);
    doc.setTextColor(46, 48, 51);
    doc.text(' mg/dL', gridX1 + 5 + doc.getTextWidth(`${averageSugar}`), gridY1 + 15);
    doc.setFontSize(7.5);
    doc.setTextColor(75, 85, 80);
    const status = averageSugar < 140 ? 'Optimal (Post-meal target)' : 'Slightly elevated';
    doc.text(`Status: ${status}`, gridX1 + 5, gridY1 + 22);
  } else {
    doc.setFontSize(11);
    doc.setTextColor(115, 125, 120);
    doc.text('No recordings yet', gridX1 + 5, gridY1 + 15);
  }

  // Box 2: BLOOD PRESSURE
  doc.setFillColor(242, 246, 244);
  doc.rect(gridX2, gridY1, gridW, gridHeight, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(115, 125, 120);
  doc.text('AVERAGE BLOOD PRESSURE', gridX2 + 5, gridY1 + 5);
  if (avgSystolic && avgDiastolic) {
    doc.setFontSize(20);
    doc.setTextColor(31, 92, 74);
    const bpStr = `${avgSystolic}/${avgDiastolic}`;
    doc.text(bpStr, gridX2 + 5, gridY1 + 15);
    doc.setFontSize(8);
    doc.setTextColor(46, 48, 51);
    doc.text(' mmHg', gridX2 + 5 + doc.getTextWidth(bpStr), gridY1 + 15);
    doc.setFontSize(7.5);
    doc.setTextColor(75, 85, 80);
    const bpStatus = avgSystolic >= 140 || avgDiastolic >= 90 ? 'Elevated (Pre-hypertensive)' : 'Regulated';
    doc.text(`Status: ${bpStatus}`, gridX2 + 5, gridY1 + 22);
  } else {
    doc.setFontSize(11);
    doc.setTextColor(115, 125, 120);
    doc.text('No recordings yet', gridX2 + 5, gridY1 + 15);
  }

  // Box 3: WEIGHT PROGRESS
  doc.setFillColor(242, 246, 244);
  doc.rect(gridX1, gridY2, gridW, gridHeight, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(115, 125, 120);
  doc.text('BODY WEIGHT TREND', gridX1 + 5, gridY2 + 5);
  if (latestWeight !== null) {
    doc.setFontSize(20);
    doc.setTextColor(31, 92, 74);
    doc.text(`${latestWeight}`, gridX1 + 5, gridY2 + 15);
    doc.setFontSize(8);
    doc.setTextColor(46, 48, 51);
    doc.text(' kg', gridX1 + 5 + doc.getTextWidth(`${latestWeight}`), gridY2 + 15);
    doc.setFontSize(7.5);
    doc.setTextColor(75, 85, 80);
    const trendText = weightDiff === null ? 'Baseline set' : weightDiff < 0 ? `${Math.abs(weightDiff)}kg shed since start` : weightDiff > 0 ? `+${weightDiff}kg change` : 'Weight stable';
    doc.text(trendText, gridX1 + 5, gridY2 + 22);
  } else {
    doc.setFontSize(11);
    doc.setTextColor(115, 125, 120);
    doc.text('No recordings yet', gridX1 + 5, gridY2 + 15);
  }

  // Box 4: DAILY HYDRATION
  doc.setFillColor(242, 246, 244);
  doc.rect(gridX2, gridY2, gridW, gridHeight, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(115, 125, 120);
  doc.text('DAILY WATER INTAKE', gridX2 + 5, gridY2 + 5);
  if (avgWater !== null) {
    doc.setFontSize(20);
    doc.setTextColor(31, 92, 74);
    doc.text(`${avgWater}`, gridX2 + 5, gridY2 + 15);
    doc.setFontSize(8);
    doc.setTextColor(46, 48, 51);
    doc.text(' Liters/day', gridX2 + 5 + doc.getTextWidth(`${avgWater}`), gridY2 + 15);
    doc.setFontSize(7.5);
    doc.setTextColor(75, 85, 80);
    const targetStatus = avgWater >= 2.5 ? 'Met target hydration (>= 2.5L)' : 'Below daily target';
    doc.text(targetStatus, gridX2 + 5, gridY2 + 22);
  } else {
    doc.setFontSize(11);
    doc.setTextColor(115, 125, 120);
    doc.text('No recordings yet', gridX2 + 5, gridY2 + 15);
  }

  // 4. Clinical Commentary Box
  const commentaryY = gridY2 + gridHeight + gap + 10;
  doc.setTextColor(31, 92, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('CLINICAL TREND REVIEW & COMMENTARY', margin, commentaryY);

  doc.setFillColor(255, 252, 245); // Warm cream-yellow box
  doc.setDrawColor(245, 230, 200);
  doc.setLineWidth(0.3);
  doc.rect(margin, commentaryY + 4, contentWidth, 38, 'FD');

  doc.setTextColor(46, 48, 51);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('Medical & Lifestyle Advisory:', margin + 5, commentaryY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 80);

  // Generate dynamic advisory sentences
  const advisoryParagraphs = [];
  if (user.conditions.includes('hypertension')) {
    advisoryParagraphs.push(
      "• Your cardiovascular profile benefits greatly from reducing artificial seasoning blocks (often extremely high in sodium) and utilizing traditional potassium-rich herbs like Scent Leaf (Efirin) and raw Garden Eggs to flush salt."
    );
  }
  if (user.conditions.includes('type-2-diabetes')) {
    advisoryParagraphs.push(
      "• To support glycemic control, favor low-glycemic swallow alternatives such as unripe plantain flour (Elubo) instead of high-sugar processed options, and prioritize dietary soluble fiber from fresh Okra (Ila) to curb glucose spikes."
    );
  }
  if (advisoryParagraphs.length === 0) {
    advisoryParagraphs.push(
      "• Maintaining a healthy traditional cooking pattern remains key. Ensure you use light steaming methods for green leafy vegetables like fluted pumpkin leaves (Ugu) to protect natural iron, folate, and metabolic enzymes."
    );
  }
  advisoryParagraphs.push(
    `• Your current hydration trend averages ${avgWater || 0} Liters per day. Maintaining a minimum of 2.5 Liters of water daily facilitates vascular health and optimizes clinical kidney filtration functions.`
  );

  let tempY = commentaryY + 17;
  advisoryParagraphs.forEach(p => {
    const lines = doc.splitTextToSize(p, contentWidth - 10);
    doc.text(lines, margin + 5, tempY);
    tempY += (lines.length * 4) + 1;
  });

  // 5. Patient Consent / Clinical Disclaimer Card
  const disclaimerY = 198;
  doc.setFillColor(252, 242, 242); // Soft red/pink box
  doc.setDrawColor(245, 220, 220);
  doc.rect(margin, disclaimerY, contentWidth, 30, 'FD');

  doc.setTextColor(153, 27, 27); // Dark red
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('CRITICAL DISCLAIMER & GUIDELINES', margin + 5, disclaimerY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(127, 29, 29);
  const disclaimerLines = doc.splitTextToSize(
    "Nourish clinical reports are educational tools and do NOT substitute for a formal diagnosis, medical advice, or therapeutic prescription. Your uploaded metrics represent self-logged metadata. Please present this summary trend sheet directly to your primary cardiologist, endocrinologist, or registered dietitian.",
    contentWidth - 10
  );
  doc.text(disclaimerLines, margin + 5, disclaimerY + 12);

  // Signoff area
  doc.setTextColor(115, 125, 120);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.text('This automated clinical trend report is compiled server-side by Nourish Diagnostics.', margin, disclaimerY + 42);

  // Draw Page 1 Footer
  drawFooter(1, 2);

  // ==========================================
  // PAGE 2: DETAILED RECORD LOGS & CULINARY HEALTH GUIDE
  // ==========================================
  doc.addPage();

  // Draw page 2 header strip
  doc.setFillColor(31, 92, 74);
  doc.rect(0, 0, pageWidth, 18, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('NOURISH • DETAILED CLINICAL RECORD LOGS', margin, 11);

  // Golden accent strip
  doc.setFillColor(200, 158, 50);
  doc.rect(0, 16, pageWidth, 1.5, 'F');

  // Table heading
  doc.setTextColor(31, 92, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('HISTORICAL METRICS LEDGER', margin, 27);

  // Manual Table Drawing
  let currentY = 32;
  const colWidths = [30, 35, 40, 45, 30]; // Total = 180
  const headers = ['Date', 'Body Weight', 'Blood Glucose', 'Blood Pressure', 'Water Intake'];

  // Table header background
  doc.setFillColor(31, 92, 74);
  doc.rect(margin, currentY, contentWidth, 7.5, 'F');

  // Table header text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  
  let colX = margin;
  headers.forEach((h, idx) => {
    doc.text(h, colX + 3.5, currentY + 5);
    colX += colWidths[idx];
  });
  
  currentY += 7.5;

  // Render log rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(46, 48, 51);

  // Max 15 logs to prevent page overflow
  const logsToRender = logs.slice(0, 15);

  logsToRender.forEach((log, rowIdx) => {
    // Alternating background color
    if (rowIdx % 2 === 0) {
      doc.setFillColor(248, 249, 248);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.rect(margin, currentY, contentWidth, 7.5, 'F');

    // Values mapping
    const values = [
      log.date,
      log.weight ? `${log.weight} kg` : '-',
      log.bloodSugar ? `${log.bloodSugar} mg/dL` : '-',
      log.systolicBP && log.diastolicBP ? `${log.systolicBP}/${log.diastolicBP} mmHg` : '-',
      log.waterIntake !== undefined ? `${log.waterIntake} L` : '-'
    ];

    let rowX = margin;
    values.forEach((v, idx) => {
      // Color warning values in red for visual health signaling
      if (idx === 2 && log.bloodSugar && log.bloodSugar >= 250) {
        doc.setTextColor(185, 28, 28); // high sugar red
        doc.setFont('helvetica', 'bold');
      } else if (idx === 3 && log.systolicBP && log.systolicBP >= 140) {
        doc.setTextColor(185, 28, 28); // high BP red
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setTextColor(46, 48, 51);
        doc.setFont('helvetica', 'normal');
      }

      doc.text(v, rowX + 3.5, currentY + 5);
      rowX += colWidths[idx];
    });

    // Horizontal bottom grid line
    doc.setDrawColor(225, 230, 226);
    doc.setLineWidth(0.15);
    doc.line(margin, currentY + 7.5, margin + contentWidth, currentY + 7.5);

    currentY += 7.5;
  });

  // 6. Culinary Health Guidelines Section (Page 2 bottom half)
  const guideY = currentY + 12;
  doc.setTextColor(31, 92, 74);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('WEST AFRICAN TRADITIONAL NUTRITIONAL BLUEPRINT', margin, guideY);

  // Guide cards
  doc.setFillColor(247, 248, 246);
  doc.setDrawColor(220, 225, 221);
  doc.rect(margin, guideY + 4, contentWidth, 54, 'FD');

  let tipY = guideY + 10;
  
  // Custom tips
  const tipsList = [
    {
      title: "Locust Beans (Iru / Dawadawa):",
      body: "An incredible fermented heart-saver. Loaded with natural cardiovascular-supporting peptides, using iru allows you to dramatically replace salt and artificial high-sodium seasoning cubes."
    },
    {
      title: "Okra (Ila):",
      body: "The high soluble fiber mucilage acts as an active barrier in the intestine, slowing down metabolic carbohydrate breakdown and smoothing blood sugar curves after a meal."
    },
    {
      title: "Scent Leaf (Efirin / Nchanwu):",
      body: "High in dietary potassium and clinical minerals. It acts as a natural mild vasodilator when boiled into aromatic herbal tea, relaxing blood pressure levels."
    },
    {
      title: "Boiled Unripe Plantain (Ogede Dudu):",
      body: "Contains clinical-grade resistant starch. Unlike white swallows (gari/pounded yam), unripe plantain has a very low glycemic load and does not spike blood glucose."
    }
  ];

  tipsList.forEach((tip) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(31, 92, 74);
    doc.text(tip.title, margin + 5, tipY);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(75, 85, 80);
    const tipLines = doc.splitTextToSize(tip.body, contentWidth - 15);
    doc.text(tipLines, margin + 5, tipY + 4);
    
    tipY += (tipLines.length * 3.5) + 6;
  });

  // Draw Page 2 Footer
  drawFooter(2, 2);

  // Save the PDF
  const filename = `${user.name.replace(/\s+/g, '_')}_Nourish_Health_Report.pdf`;
  doc.save(filename);
}

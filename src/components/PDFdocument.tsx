// src/components/PDFdocument.tsx
// Điểm hợp thành (composition root) cho việc render PDF.
// Mỗi template có thiết kế riêng được tách thành module riêng trong ./pdf/templates.
// File này chỉ giữ: dispatch chọn template + fallback chung (generic layout).
import React from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import type { CVData } from '../types';
import {
  type TemplateType,
  type CVThemeColors,
  type CustomLayoutConfig,
  templates,
} from '../types/template.types';
import { formatDate, getSectionTitle, safeText } from '../utils/removeVietnameseAccents';
import { getPdfStyles } from './pdf/styles';
import { renderCustomLayout } from './pdf/templates/customLayout';
import { renderMinimal2ColLayout } from './pdf/templates/minimal2col';
import { renderRotterdamLayout } from './pdf/templates/rotterdam';
import { renderMau72Layout } from './pdf/templates/mau72';
import { renderGreenTimelineLayout } from './pdf/templates/greenTimeline';
import { renderCharcoalCreamLayout } from './pdf/templates/charcoalCream';
import { renderOrangeRightLayout } from './pdf/templates/orangeRight';
import { renderClassicLayout } from './pdf/templates/classic';
import { renderEmilyLayout } from './pdf/templates/emily';
import { renderNavyColumn } from './pdf/templates/navyColumn';
import { renderPastelFrame } from './pdf/templates/pastelFrame';

// ==================== PDF DOCUMENT ====================
interface PDFDocumentProps {
  data: CVData;
  templateId?: TemplateType;
  colors?: CVThemeColors | null;
  // Khi templateId là custom (tiền tố 'custom:'), truyền config tương ứng.
  customLayout?: CustomLayoutConfig | null;
}

export const PDFDocument: React.FC<PDFDocumentProps> = ({
  data,
  templateId = 'minimal2col',
  colors,
  customLayout
}) => {
  // Ưu tiên render custom layout nếu có config.
  if (customLayout) {
    return renderCustomLayout(data, customLayout, colors);
  }

  const {
    personalInfo,
    summary,
    objective,
    education,
    experience,
    skills,
    projects,
    certifications = [],
    languages = [],
    hobbies = []
  } = data;

  const template = templates.find(t => t.id === templateId) || templates[0];
  const styles = getPdfStyles(templateId);
  const layout = template.layout;

  // ===== Minimal 2-column (asymmetric) template — dedicated layout =====
  if (templateId === 'minimal2col') {
    return renderMinimal2ColLayout(data, colors);
  }

  // ===== Rotterdam (editorial asymmetric) template — dedicated layout =====
  if (templateId === 'rotterdam') {
    return renderRotterdamLayout(data, colors);
  }

  // ===== Mãu 72 (timviec reference) template — dedicated layout =====
  if (templateId === 'mau72') {
    return renderMau72Layout(data, colors);
  }

  // ===== Green Timeline (2-column asymmetric) template — dedicated layout =====
  if (templateId === 'greenTimeline') {
    return renderGreenTimelineLayout(data, colors);
  }

  // ===== Charcoal Cream (2-column, full-width header) template — dedicated layout =====
  if (templateId === 'charcoalCream') {
    return renderCharcoalCreamLayout(data, colors);
  }

  // ===== Orange Right (2-column, portrait sidebar) template — dedicated layout =====
  if (templateId === 'orangeRight') {
    return renderOrangeRightLayout(data, colors);
  }

  // ===== Classic Editorial (2-column, full header + hollow-dot timeline) template =====
  if (templateId === 'classic') {
    return renderClassicLayout(data, colors);
  }

  // ===== Emily (navy header + gold, serif, 2-column with progress bars) template =====
  if (templateId === 'emily') {
    return renderEmilyLayout(data, colors);
  }

  // ===== Navy Column (2-column: white left + navy right sidebar) template =====
  if (templateId === 'navyColumn') {
    return renderNavyColumn(data, colors);
  }

  // ===== Pastel Frame (2-column: narrow left + yellow/orange framed right) template =====
  if (templateId === 'pastelFrame') {
    return renderPastelFrame(data, colors);
  }


  // Render sidebar
  const renderSidebar = () => {
    if (layout === 'single') return null;

    return (
      <View style={styles.sidebar}>
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitleNoBorder}>{getSectionTitle('🛠️ KỸ NĂNG')}</Text>
            {skills.map((skill) => (
              <Text key={skill.id} style={styles.skillTagSidebar}>
                {safeText(skill.name)}
                {skill.level && ` ★`.repeat(Math.min(skill.level, 5))}
              </Text>
            ))}
          </View>
        )}

        {languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitleNoBorder}>{getSectionTitle('🌐 NGÔN NGỮ')}</Text>
            {languages.map((lang) => (
              <View key={lang.id} style={styles.langItem}>
                <Text style={styles.langName}>{safeText(lang.name)}</Text>
                <Text style={styles.langLevel}>{safeText(lang.level)}</Text>
              </View>
            ))}
          </View>
        )}

        {certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitleNoBorder}>{getSectionTitle('🏆 CHỨNG CHỈ')}</Text>
            {certifications.slice(0, 4).map((cert) => (
              <View key={cert.id} style={styles.certItem}>
                <Text style={styles.certName}>{safeText(cert.name)}</Text>
                <Text style={styles.certIssuer}>{safeText(cert.issuer)}</Text>
              </View>
            ))}
          </View>
        )}

        {hobbies.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitleNoBorder}>{getSectionTitle('🎯 SỞ THÍCH')}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
              {hobbies.map((hobby) => (
                <Text key={hobby.id} style={styles.hobbyText}>
                  {safeText(hobby.name)}
                </Text>
              ))}
            </View>
          </View>
        )}
      </View>
    );
  };

  // Render main content
  const renderMainContent = () => {
    return (
      <View style={styles.mainContent}>
        <View style={styles.header}>
          <Text style={styles.name}>{safeText(personalInfo.fullName) || 'Your Name'}</Text>
          <Text style={styles.title}>{safeText(personalInfo.title) || 'Job Title'}</Text>
          <View style={styles.contactRow}>
            {personalInfo.email && <Text style={styles.contactItem}>{safeText(personalInfo.email)}</Text>}
            {personalInfo.phone && <Text style={styles.contactItem}>{safeText(personalInfo.phone)}</Text>}
            {personalInfo.address && <Text style={styles.contactItem}>{safeText(personalInfo.address)}</Text>}
            {personalInfo.website && <Text style={styles.contactItem}>{safeText(personalInfo.website)}</Text>}
            {personalInfo.linkedin && <Text style={styles.contactItem}>{safeText(personalInfo.linkedin)}</Text>}
            {personalInfo.github && <Text style={styles.contactItem}>{safeText(personalInfo.github)}</Text>}
          </View>
        </View>

        {objective && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🎯 MỤC TIÊU NGHỀ NGHIỆP')}</Text>
            <Text style={styles.objective}>{safeText(objective)}</Text>
          </View>
        )}

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('📝 TÓM TẮT')}</Text>
            <Text style={styles.summary}>{safeText(summary)}</Text>
          </View>
        )}

        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('💼 KINH NGHIỆM LÀM VIỆC')}</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View>
                    <Text style={styles.itemTitle}>{safeText(exp.position)}</Text>
                    <Text style={styles.itemSubtitle}>{safeText(exp.company)}</Text>
                  </View>
                  <Text style={styles.itemDate}>
                    {formatDate(exp.startDate)} - {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                  </Text>
                </View>
                <Text style={styles.itemDescription}>{safeText(exp.description)}</Text>
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🎓 HỌC VẤN')}</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View>
                    <Text style={styles.itemTitle}>{safeText(edu.degree)}</Text>
                    <Text style={styles.itemSubtitle}>{safeText(edu.institution)}</Text>
                    {edu.field && <Text style={styles.itemSubtitle}>Major: {safeText(edu.field)}</Text>}
                  </View>
                  <Text style={styles.itemDate}>
                    {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                  </Text>
                </View>
                {edu.description && <Text style={styles.itemDescription}>{safeText(edu.description)}</Text>}
              </View>
            ))}
          </View>
        )}

        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🚀 DỰ ÁN')}</Text>
            {layout === 'three-column' ? (
              <View style={styles.gridContainer}>
                {projects.map((project) => (
                  <View key={project.id} style={styles.gridItem}>
                    <Text style={styles.itemTitle}>{safeText(project.name)}</Text>
                    <Text style={styles.itemDescription}>{safeText(project.description)}</Text>
                    {project.technologies.length > 0 && (
                      <Text style={styles.itemDescription}>
                        Tech: {project.technologies.map(t => safeText(t)).join(', ')}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            ) : (
              projects.map((project) => (
                <View key={project.id} style={styles.item}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.itemTitle}>{safeText(project.name)}</Text>
                    {project.link && <Text style={styles.itemDate}>{safeText(project.link)}</Text>}
                  </View>
                  <Text style={styles.itemDescription}>{safeText(project.description)}</Text>
                  {project.technologies.length > 0 && (
                    <Text style={styles.itemDescription}>
                      Tech: {project.technologies.map(t => safeText(t)).join(', ')}
                    </Text>
                  )}
                </View>
              ))
            )}
          </View>
        )}

        {layout === 'single' && certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🏆 CHỨNG CHỈ')}</Text>
            {certifications.map((cert) => (
              <View key={cert.id} style={styles.certItem}>
                <View style={styles.itemHeader}>
                  <Text style={styles.certName}>{safeText(cert.name)}</Text>
                  {cert.date && <Text style={styles.certDate}>{formatDate(cert.date)}</Text>}
                </View>
                <Text style={styles.certIssuer}>{safeText(cert.issuer)}</Text>
              </View>
            ))}
          </View>
        )}

        {layout === 'single' && languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🌐 NGÔN NGỮ')}</Text>
            {languages.map((lang) => (
              <View key={lang.id} style={styles.langItem}>
                <Text style={styles.langName}>{safeText(lang.name)}</Text>
                <Text style={styles.langLevel}>• {safeText(lang.level)}</Text>
                {lang.certificate && <Text style={styles.langCert}>• {safeText(lang.certificate)}</Text>}
                {lang.score && <Text style={styles.langCert}>• {safeText(lang.score)}</Text>}
              </View>
            ))}
          </View>
        )}

        {layout === 'single' && hobbies.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{getSectionTitle('🎯 SỞ THÍCH')}</Text>
            <View style={styles.skillRow}>
              {hobbies.map((hobby) => (
                <View key={hobby.id} style={styles.hobbyItem}>
                  <Text style={styles.hobbyText}>
                    {safeText(hobby.name)}
                    {hobby.description && ` (${safeText(hobby.description)})`}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {layout === 'single' ? (
          renderMainContent()
        ) : (
          <>
            {renderSidebar()}
            {renderMainContent()}
          </>
        )}
      </Page>
    </Document>
  );
};

export default PDFDocument;

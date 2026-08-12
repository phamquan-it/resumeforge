// src/components/pdf/templates/customLayout.tsx
// Renderer chung cho "Custom Layout" — bố cục driven bởi lựa chọn grid + style.
// Không thuộc 6 mẫu có sẵn; tự tính styles từ CustomLayoutConfig.
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData } from '../../../types';
import type { CVThemeColors, CustomLayoutConfig, CustomStyle } from '../../../types/template.types';
import { customLayoutStyles } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

// ==================== STYLES driven by grid + style ====================
function buildStyles(grid: CustomLayoutConfig['grid'], style: CustomStyle, theme?: CVThemeColors | null) {
  const accent = theme?.accent || style.accent;
  const primary = theme?.primary || '#1a1a2e';
  const radius = style.rounded ? 6 : 0;

  const sidebarWidth = grid === 'two-left' || grid === 'two-right' ? '30%' : grid === 'three' ? '25%' : 0;
  const rowDirection =
    grid === 'two-left' ? 'row' : grid === 'two-right' ? 'row-reverse' : grid === 'single' ? 'column' : 'row';

  return StyleSheet.create({
    page: {
      flexDirection: rowDirection,
      fontFamily: 'Helvetica',
      fontSize: 10,
      backgroundColor: '#ffffff',
      color: '#2c3e50',
    },
    sidebar: {
      width: sidebarWidth || 0,
      padding: 16,
      backgroundColor: '#f4f5f7',
    },
    main: {
      flex: 1,
      padding: 24,
    },
    name: {
      fontSize: 26,
      fontWeight: 'bold',
      color: primary,
      marginBottom: 4,
    },
    title: {
      fontSize: 14,
      color: accent,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 14,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: accent + '55',
      borderBottomStyle: 'solid',
      fontSize: 9,
      color: '#6b7280',
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: style.boldSections ? 'bold' : 'normal',
      letterSpacing: 0.5,
      color: primary,
      marginTop: 14,
      marginBottom: 6,
      paddingVertical: 3,
      paddingHorizontal: style.rounded ? 8 : 0,
      backgroundColor: style.rounded ? accent + '18' : undefined,
      borderBottom: style.rounded ? 'none' : `2 solid ${accent}`,
      borderRadius: style.rounded ? 4 : 0,
      textTransform: 'uppercase',
    },
    text: {
      fontSize: 9,
      color: '#444',
      lineHeight: 1.5,
    },
    item: {
      marginBottom: 9,
    },
    itemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    itemTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      color: primary,
    },
    itemSub: {
      fontSize: 10,
      color: '#6b7280',
    },
    itemDate: {
      fontSize: 8,
      color: accent,
      fontWeight: 'bold',
    },
    skillRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 5,
      marginTop: 4,
    },
    skillTag: {
      backgroundColor: accent + '22',
      color: primary,
      padding: '3 7',
      borderRadius: radius || 3,
      fontSize: 8,
      fontWeight: 'bold',
    },
    bullet: {
      fontSize: 9,
      color: '#444',
      lineHeight: 1.5,
      marginTop: 1,
      paddingLeft: 8,
    },
    divider: {
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
      borderBottomStyle: 'solid',
      marginVertical: 6,
    },
  });
}

export function renderCustomLayout(
  data: CVData,
  config: CustomLayoutConfig,
  theme?: CVThemeColors | null
) {
  const styleDef = customLayoutStyles.find((s) => s.id === config.style) || customLayoutStyles[0];
  const s = buildStyles(config.grid, styleDef, theme);

  const { personalInfo, summary, objective, education, experience, skills, projects } = data;
  const certifications = data.certifications || [];
  const awards = data.awards || [];
  const languages = data.languages || [];
  const hobbies = data.hobbies || [];

  const toLines = (t: string) => t.split('\n').map((l) => l.trim()).filter(Boolean);

  const renderExperiences = () =>
    experience.map((exp) => (
      <View key={exp.id} style={s.item}>
        <View style={s.itemHeader}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={s.itemTitle}>{safeText(exp.position)}</Text>
            {exp.company && <Text style={s.itemSub}>{safeText(exp.company)}</Text>}
          </View>
          <Text style={s.itemDate}>
            {exp.startDate ? formatDate(exp.startDate) : ''}—
            {exp.endDate ? ` ${formatDate(exp.endDate)}` : ' Present'}
          </Text>
        </View>
        {exp.description &&
          (toLines(exp.description).length > 1
            ? toLines(exp.description).map((l, i) => <Text key={i} style={s.bullet}>• {safeText(l)}</Text>)
            : <Text style={s.text}>{safeText(exp.description)}</Text>)}
      </View>
    ));

  const renderProjects = () =>
    projects.map((proj) => (
      <View key={proj.id} style={s.item}>
        <View style={s.itemHeader}>
          <Text style={s.itemTitle}>{safeText(proj.name)}</Text>
          {proj.link && <Text style={s.itemDate}>{safeText(proj.link)}</Text>}
        </View>
        {proj.description && <Text style={s.text}>{safeText(proj.description)}</Text>}
        {proj.technologies.length > 0 && (
          <View style={s.skillRow}>
            {proj.technologies.map((t, i) => <Text key={i} style={s.skillTag}>{safeText(t)}</Text>)}
          </View>
        )}
      </View>
    ));

  const sidebar = (
    <>
      {skills.length > 0 && (
        <View>
          <Text style={s.sectionTitle}>Skills</Text>
          <View style={s.skillRow}>
            {skills.map((skill) => <Text key={skill.id} style={s.skillTag}>{safeText(skill.name)}</Text>)}
          </View>
        </View>
      )}
      {languages.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={s.sectionTitle}>Languages</Text>
          {languages.map((lang) => (
            <Text key={lang.id} style={s.text}>
              {safeText(lang.name)}{lang.level ? ` — ${safeText(lang.level)}` : ''}
            </Text>
          ))}
        </View>
      )}
      {certifications.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={s.sectionTitle}>Certifications</Text>
          {certifications.map((cert) => (
            <Text key={cert.id} style={s.text}>
              {safeText(cert.name)}{cert.date ? ` · ${safeText(cert.date.split('-')[0])}` : ''}
            </Text>
          ))}
        </View>
      )}
      {awards.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={s.sectionTitle}>Awards</Text>
          {awards.map((award) => (
            <Text key={award.id} style={s.text}>
              {safeText(award.name)}
              {award.organizer ? ` — ${safeText(award.organizer)}` : ''}
              {award.year ? ` · ${safeText(award.year)}` : ''}
            </Text>
          ))}
        </View>
      )}
      {hobbies.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={s.sectionTitle}>Hobbies</Text>
          <View style={s.skillRow}>
            {hobbies.map((h) => <Text key={h.id} style={s.skillTag}>{safeText(h.name)}</Text>)}
          </View>
        </View>
      )}
    </>
  );

  const main = (
    <>
      <Text style={s.name}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
      <Text style={s.title}>{safeText(personalInfo.title) || ''}</Text>
      <View style={s.contactRow}>
        {[personalInfo.email, personalInfo.phone, personalInfo.address, personalInfo.website, personalInfo.github, personalInfo.linkedin]
          .filter(Boolean)
          .map(safeText)
          .join('  •  ')}
      </View>

      {objective && (
        <View>
          <Text style={s.sectionTitle}>Objective</Text>
          <Text style={s.text}>{safeText(objective)}</Text>
        </View>
      )}
      {summary && (
        <View>
          <Text style={s.sectionTitle}>Summary</Text>
          <Text style={s.text}>{safeText(summary)}</Text>
        </View>
      )}
      {experience.length > 0 && (
        <View>
          <Text style={s.sectionTitle}>Experience</Text>
          {renderExperiences()}
        </View>
      )}
      {education.length > 0 && (
        <View>
          <Text style={s.sectionTitle}>Education</Text>
          {education.map((edu) => (
            <View key={edu.id} style={s.item}>
              <View style={s.itemHeader}>
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={s.itemTitle}>{safeText(edu.degree)}</Text>
                  <Text style={s.itemSub}>{safeText(edu.institution)}</Text>
                </View>
                {edu.endDate && <Text style={s.itemDate}>{formatDate(edu.endDate)}</Text>}
              </View>
              {edu.description && <Text style={s.text}>{safeText(edu.description)}</Text>}
            </View>
          ))}
        </View>
      )}
      {projects.length > 0 && (
        <View>
          <Text style={s.sectionTitle}>Projects</Text>
          {renderProjects()}
        </View>
      )}
    </>
  );

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {sidebar && gridHasSidebar(config.grid) && <View style={s.sidebar}>{sidebar}</View>}
        <View style={s.main}>{main}</View>
      </Page>
    </Document>
  );
}

function gridHasSidebar(grid: CustomLayoutConfig['grid']): boolean {
  return grid === 'two-left' || grid === 'two-right' || grid === 'three';
}

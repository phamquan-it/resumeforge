// src/components/pdf/templates/minimal2col.tsx
// Template Tối giản 2 cột — bố cục 2 cột bất đối xứng, tối giản, nhấn vàng.
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData } from '../../../types';
import type { CVThemeColors } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

// ==================== 2-COLUMN MINIMAL TEMPLATE ====================
const getMinimal2ColStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, title: theme.primary }
    : { accent: '#eab308', title: '#000000' };
  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#111111',
    },
    // Full-width header area at top of left column
    miniHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 16,
      paddingTop: 4,
    },
    miniHeaderLeft: {
      flex: 1,
      paddingRight: 12,
    },
    miniName: {
      fontSize: 30,
      fontWeight: 'bold',
      color: c.title,
      letterSpacing: 0.5,
      marginBottom: 2,
    },
    miniTitle: {
      fontSize: 13,
      color: '#6b7280',
      marginBottom: 8,
    },
    miniWebRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
    },
    miniWebBar: {
      backgroundColor: c.accent,
      paddingHorizontal: 6,
      paddingVertical: 3,
    },
    miniWebText: {
      fontSize: 9,
      color: '#000000',
    },
    miniWebSquare: {
      width: 10,
      height: 10,
      backgroundColor: c.accent,
      marginLeft: 6,
    },
    miniHeaderRight: {
      alignItems: 'flex-end',
      borderLeft: '1 solid #d1d5db',
      paddingLeft: 12,
    },
    miniContactItem: {
      fontSize: 9,
      color: '#6b7280',
      marginBottom: 2,
      textAlign: 'right',
    },
    // Body columns
    miniBody: {
      flexDirection: 'row',
    },
    miniSidebar: {
      width: '33%',
      paddingRight: 16,
    },
    miniMain: {
      width: '66%',
      paddingLeft: 16,
      borderLeft: '1 solid #e5e7eb',
    },
    miniSectionTitle: {
      fontSize: 10,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.title,
      textTransform: 'uppercase',
      marginBottom: 8,
      marginTop: 16,
    },
    miniSectionTitleFirst: {
      fontSize: 10,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.title,
      textTransform: 'uppercase',
      marginBottom: 8,
      marginTop: 4,
    },
    miniSideBlock: {
      marginBottom: 2,
    },
    miniLabel: {
      fontSize: 8,
      color: '#6b7280',
      fontStyle: 'italic',
    },
    miniValue: {
      fontSize: 9,
      color: '#111111',
    },
    miniEduItem: {
      marginBottom: 10,
    },
    miniEduDivider: {
      borderBottom: '1 solid #e5e7eb',
      marginVertical: 8,
    },
    miniSkillRow: {
      marginBottom: 3,
      flexDirection: 'row',
    },
    miniSummary: {
      flexDirection: 'row',
      marginBottom: 4,
    },
    miniSummaryBar: {
      width: 3,
      backgroundColor: c.accent,
      marginRight: 8,
    },
    miniSummaryText: {
      flex: 1,
      fontSize: 9,
      color: '#374151',
      lineHeight: 1.5,
    },
    miniExpBlock: {
      marginBottom: 18,
    },
    miniExpHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
    },
    miniExpLeft: {
      flex: 1,
      paddingRight: 8,
    },
    miniExpTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      color: c.title,
    },
    miniExpCompany: {
      fontSize: 9,
      color: '#6b7280',
      marginTop: 1,
    },
    miniExpDate: {
      fontSize: 9,
      color: '#6b7280',
      borderLeft: '1 solid #d1d5db',
      paddingLeft: 8,
    },
    miniExpDesc: {
      fontSize: 9,
      color: '#374151',
      lineHeight: 1.4,
      marginTop: 3,
    },
    miniBullet: {
      flexDirection: 'row',
      marginBottom: 3,
    },
    miniBulletMark: {
      width: 4,
      height: 4,
      backgroundColor: c.accent,
      marginTop: 3,
      marginRight: 6,
    },
    miniBulletText: {
      flex: 1,
      fontSize: 9,
      color: '#374151',
      lineHeight: 1.4,
    },
  });
};

export const renderMinimal2ColLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getMinimal2ColStyles(theme);
  const {
    personalInfo,
    summary,
    education,
    experience,
    skills,
    projects = [],
    certifications = [],
    awards = [],
    languages = [],
    hobbies = [],
  } = data;

  const toLines = (text: string): string[] =>
    text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <View style={{ flex: 1, padding: 32 }}>
          {/* ===== HEADER ===== */}
          <View style={s.miniHeader}>
            <View style={s.miniHeaderLeft}>
              <Text style={s.miniName}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
              <Text style={s.miniTitle}>{safeText(personalInfo.title) || ''}</Text>
              {(personalInfo.website || personalInfo.github) && (
                <View style={s.miniWebRow}>
                  <View style={s.miniWebBar}>
                    <Text style={s.miniWebText}>
                      {safeText(personalInfo.website || personalInfo.github)}
                    </Text>
                  </View>
                  <View style={s.miniWebSquare} />
                </View>
              )}
            </View>
            <View style={s.miniHeaderRight}>
              {personalInfo.phone && (
                <Text style={s.miniContactItem}>{safeText(personalInfo.phone)}</Text>
              )}
              {personalInfo.email && (
                <Text style={s.miniContactItem}>{safeText(personalInfo.email)}</Text>
              )}
            </View>
          </View>

          {/* ===== 2-COLUMN BODY ===== */}
          <View style={s.miniBody}>
            {/* LEFT — personal info / supplementary */}
            <View style={s.miniSidebar}>
              {personalInfo.address && (
                <View style={s.miniSideBlock}>
                  <Text style={s.miniLabel}>LOCATION</Text>
                  <Text style={s.miniValue}>{safeText(personalInfo.address)}</Text>
                </View>
              )}

              {education.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>EDUCATION</Text>
                  {education.map((edu, idx) => (
                    <View key={edu.id}>
                      <Text style={[s.miniValue, { fontWeight: 'bold' }]}>{safeText(edu.degree)}</Text>
                      <Text style={s.miniValue}>{safeText(edu.institution)}</Text>
                      {edu.endDate && (
                        <Text style={[s.miniValue, { color: '#9ca3af' }]}>
                          {formatDate(edu.endDate)}
                        </Text>
                      )}
                      {idx < education.length - 1 && <View style={s.miniEduDivider} />}
                    </View>
                  ))}
                </>
              )}

              {skills.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>SKILLS</Text>
                  {skills.map((skill) => (
                    <View key={skill.id} style={s.miniSkillRow}>
                      <Text style={s.miniBulletMark} />
                      <Text style={s.miniBulletText}>{safeText(skill.name)}</Text>
                    </View>
                  ))}
                </>
              )}

              {certifications.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>CERTIFICATIONS</Text>
                  {certifications.map((cert) => (
                    <View key={cert.id} style={s.miniSkillRow}>
                      <View style={s.miniBulletMark} />
                      <Text style={s.miniBulletText}>
                        {safeText(cert.name)}
                        {cert.issuer ? ` — ${safeText(cert.issuer)}` : ''}
                        {cert.date ? ` · ${safeText(cert.date.split('-')[0])}` : ''}
                      </Text>
                    </View>
                  ))}
                </>
              )}

              {languages.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>LANGUAGES</Text>
                  {languages.map((lang) => (
                    <View key={lang.id} style={s.miniSkillRow}>
                      <View style={s.miniBulletMark} />
                      <Text style={s.miniBulletText}>
                        {safeText(lang.name)}
                        {lang.level ? ` — ${safeText(lang.level)}` : ''}
                      </Text>
                    </View>
                  ))}
                </>
              )}

              {awards.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>AWARDS</Text>
                  {awards.map((awd) => (
                    <View key={awd.id} style={s.miniSkillRow}>
                      <View style={s.miniBulletMark} />
                      <Text style={s.miniBulletText}>
                        {safeText(awd.name)}
                        {awd.year ? ` (${safeText(awd.year)})` : ''}
                      </Text>
                    </View>
                  ))}
                </>
              )}

              {hobbies.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>INTERESTS</Text>
                  {hobbies.map((hb) => (
                    <View key={hb.id} style={s.miniSkillRow}>
                      <View style={s.miniBulletMark} />
                      <Text style={s.miniBulletText}>{safeText(hb.name)}</Text>
                    </View>
                  ))}
                </>
              )}
            </View>

            {/* RIGHT — main content */}
            <View style={s.miniMain}>
              {summary && (
                <>
                  <Text style={s.miniSectionTitleFirst}>ABOUT ME</Text>
                  <View style={s.miniSummary}>
                    <View style={s.miniSummaryBar} />
                    <Text style={s.miniSummaryText}>
                      {summary.split('\n').map((line, i) => (
                        <Text key={i}>{i > 0 ? '\n' : ''}{safeText(line)}</Text>
                      ))}
                    </Text>
                  </View>
                </>
              )}

              {experience.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>WORK EXPERIENCE</Text>
                  {experience.map((exp) => (
                    <View key={exp.id} style={s.miniExpBlock}>
                      <View style={s.miniExpHeader}>
                        <View style={s.miniExpLeft}>
                          <Text style={s.miniExpTitle}>{safeText(exp.position)}</Text>
                          {exp.company && (
                            <Text style={s.miniExpCompany}>{safeText(exp.company)}</Text>
                          )}
                        </View>
                        {(exp.startDate || exp.endDate) && (
                          <Text style={s.miniExpDate}>
                            {exp.startDate ? formatDate(exp.startDate) : ''} —
                            {exp.endDate ? ` ${formatDate(exp.endDate)}` : ' Present'}
                          </Text>
                        )}
                      </View>
                      {exp.description &&
                        (toLines(exp.description).length > 1 ? (
                          toLines(exp.description).map((line, i) => (
                            <View key={i} style={s.miniBullet}>
                              <View style={s.miniBulletMark} />
                              <Text style={s.miniBulletText}>{safeText(line)}</Text>
                            </View>
                          ))
                        ) : (
                          <Text style={s.miniExpDesc}>{safeText(exp.description)}</Text>
                        ))}
                    </View>
                  ))}
                </>
              )}

              {projects.length > 0 && (
                <>
                  <Text style={s.miniSectionTitle}>PROJECTS</Text>
                  {projects.map((proj) => (
                    <View key={proj.id} style={s.miniExpBlock}>
                      <Text style={s.miniExpTitle}>{safeText(proj.name)}</Text>
                      {proj.description && (
                        <Text style={s.miniExpDesc}>{safeText(proj.description)}</Text>
                      )}
                    </View>
                  ))}
                </>
              )}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};


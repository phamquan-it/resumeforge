// src/components/pdf/templates/charcoalCream.tsx
// Template Xám Kem Cam — CV hiện đại 2 cột, header ngang + cột phải xám đậm, tông kem – cam nhấn.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== CHARCOAL CREAM (2-COLUMN, FULL-WIDTH HEADER) TEMPLATE ====================
const getCharcoalCreamStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, heading: theme.primary }
    : { accent: '#e07a3f', heading: '#c05e27' };
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#2b2b2b',
    },
    // Full-width neutral grey header (name bottom/right area shows on dark)
    header: {
      backgroundColor: '#55514d',
      height: 120,
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
      paddingRight: 30,
      paddingBottom: 18,
    },
    headerName: {
      fontSize: 30,
      fontWeight: 'bold',
      color: '#ffffff',
      letterSpacing: 1,
      textAlign: 'right',
      marginBottom: 3,
    },
    headerTitle: {
      fontSize: 13,
      color: '#f0e6d8',
      textAlign: 'right',
      letterSpacing: 0.5,
    },
    // Body split: left cream (main) + right dark grey (sidebar)
    body: {
      flexDirection: 'row',
    },
    main: {
      width: '67%',
      backgroundColor: '#f3efe6',
      paddingHorizontal: 28,
      paddingTop: 26,
      paddingBottom: 30,
    },
    sidebar: {
      width: '33%',
      backgroundColor: '#33302e',
      paddingHorizontal: 22,
      paddingTop: 26,
      paddingBottom: 30,
    },
    // ===== LEFT column section header (orange circle + title + hairline) =====
    sectionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 22,
      marginBottom: 4,
    },
    sectionTitleFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 0,
      marginBottom: 4,
    },
    sectionCircle: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: c.accent,
      marginRight: 10,
    },
    sectionTitleText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: c.heading,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    sectionHairline: {
      borderBottomWidth: 1.5,
      borderBottomColor: c.accent,
      borderBottomStyle: 'solid',
      marginBottom: 14,
      marginTop: 6,
      width: '100%',
    },
    // Paragraph body
    paragraph: {
      fontSize: 9.5,
      color: '#2b2b2b',
      lineHeight: 1.6,
      marginBottom: 4,
    },
    // Education / experience entries
    entry: {
      marginBottom: 16,
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 4,
    },
    entryTitle: {
      flex: 1,
      fontWeight: 'bold',
      fontSize: 11,
      color: '#2b2b2b',
      paddingRight: 8,
    },
    entryDate: {
      fontSize: 9,
      color: c.heading,
      fontWeight: 'bold',
      textAlign: 'right',
    },
    entryRole: {
      fontSize: 10,
      color: '#6b655c',
      fontWeight: 'bold',
      marginBottom: 4,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 4,
    },
    bulletMark: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.accent,
      marginTop: 4,
      marginRight: 8,
    },
    bulletText: {
      flex: 1,
      fontSize: 9.5,
      color: '#2b2b2b',
      lineHeight: 1.55,
    },

    // ===== RIGHT column (dark grey sidebar) =====
    // Avatar
    avatarWrap: {
      alignItems: 'center',
      marginBottom: 18,
    },
    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: '#4a4643',
    },
    // Contact rows: orange icon + white text
    contactRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 9,
    },
    contactIcon: {
      width: 9,
      height: 9,
      borderRadius: 4.5,
      backgroundColor: c.accent,
      marginTop: 3,
      marginRight: 10,
    },
    contactText: {
      flex: 1,
      fontSize: 9,
      color: '#ffffff',
      lineHeight: 1.4,
    },
    // Sidebar section header (orange circle + title + hairline)
    sideSectionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 22,
      marginBottom: 4,
    },
    sideSectionTitleFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 6,
      marginBottom: 4,
    },
    sideCircle: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: c.accent,
      marginRight: 8,
    },
    sideSectionTitleText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: c.accent,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    sideHairline: {
      borderBottomWidth: 1,
      borderBottomColor: c.accent,
      borderBottomStyle: 'solid',
      marginTop: 5,
      marginBottom: 12,
      width: '100%',
    },
    // Skill name + horizontal orange progress bar on light grey track
    skillBlock: {
      marginBottom: 11,
    },
    skillLabel: {
      fontSize: 9,
      color: '#ffffff',
      marginBottom: 4,
    },
    skillTrack: {
      width: '100%',
      height: 6,
      backgroundColor: '#5a5653',
      borderRadius: 3,
    },
    skillFill: {
      height: 6,
      backgroundColor: c.accent,
      borderRadius: 3,
    },
    // Year-prefixed achievement/cert rows (white/light grey text)
    sideItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 9,
    },
    sideItemYear: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.accent,
      width: 32,
      marginRight: 8,
    },
    sideItemText: {
      flex: 1,
      fontSize: 9,
      color: '#ffffff',
      lineHeight: 1.4,
    },
    sideItemTextDim: {
      flex: 1,
      fontSize: 9,
      color: '#d5cfc6',
      lineHeight: 1.4,
    },
  });
};

export const renderCharcoalCreamLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getCharcoalCreamStyles(theme);
  const {
    personalInfo, summary, objective, education, experience, skills,
    projects, certifications = [], awards = [], languages = [], hobbies = [],
  } = data;

  const toLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Render a skill as an orange progress bar (fill proportional to level 1..5)
  const renderSkillBar = (skill: Skill) => {
    const level = Math.max(1, Math.min(skill.level ?? 3, 5));
    const pct = `${(level / 5) * 100}%`;
    return (
      <View key={skill.id} style={s.skillBlock}>
        <Text style={s.skillLabel}>{safeText(skill.name)}</Text>
        <View style={s.skillTrack}>
          <View style={[s.skillFill, { width: pct }]} />
        </View>
      </View>
    );
  };

  // Render a section header (circle + title + hairline to the right)
  const renderSectionHeader = (title: string, first = false) => (
    <>
      <View style={first ? s.sectionTitleFirst : s.sectionTitle}>
        <View style={s.sectionCircle} />
        <Text style={s.sectionTitleText}>{title}</Text>
      </View>
      <View style={s.sectionHairline} />
    </>
  );

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== FULL-WIDTH HEADER ===== */}
        <View style={s.header}>
          <Text style={s.headerName}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
          <Text style={s.headerTitle}>{safeText(personalInfo.title) || ''}</Text>
        </View>

        {/* ===== BODY ===== */}
        <View style={s.body}>
          {/* LEFT — main content (cream) */}
          <View style={s.main}>
            {objective && (
              <>
                {renderSectionHeader('Objective', true)}
                <Text style={s.paragraph}>{safeText(objective)}</Text>
              </>
            )}

            {summary && (
              <>
                {renderSectionHeader('Professional Summary')}
                <Text style={s.paragraph}>{safeText(summary)}</Text>
              </>
            )}

            {education.length > 0 && (
              <>
                {renderSectionHeader('Education')}
                {education.map((edu) => (
                  <View key={edu.id} style={s.entry}>
                    <View style={s.entryHeader}>
                      <Text style={s.entryTitle}>{safeText(edu.institution)}</Text>
                      <Text style={s.entryDate}>
                        {edu.startDate ? formatDate(edu.startDate) : ''}
                        {edu.endDate ? ` — ${formatDate(edu.endDate)}` : ''}
                      </Text>
                    </View>
                    {edu.field && (
                      <Text style={s.entryRole}>
                        {safeText(edu.degree)}{edu.field ? `, ${safeText(edu.field)}` : ''}
                      </Text>
                    )}
                    {edu.description && (
                      <Text style={s.paragraph}>{safeText(edu.description)}</Text>
                    )}
                  </View>
                ))}
              </>
            )}

            {experience.length > 0 && (
              <>
                {renderSectionHeader('Work Experience')}
                {experience.map((exp) => (
                  <View key={exp.id} style={s.entry}>
                    <View style={s.entryHeader}>
                      <Text style={s.entryTitle}>{safeText(exp.company)}</Text>
                      <Text style={s.entryDate}>
                        {exp.startDate ? formatDate(exp.startDate) : ''}
                        {exp.endDate ? ` — ${formatDate(exp.endDate)}` : ' — Present'}
                      </Text>
                    </View>
                    {exp.position && (
                      <Text style={s.entryRole}>{safeText(exp.position)}</Text>
                    )}
                    {exp.description &&
                      (toLines(exp.description).length > 1 ? (
                        toLines(exp.description).map((line, i) => (
                          <View key={i} style={s.bulletRow}>
                            <View style={s.bulletMark} />
                            <Text style={s.bulletText}>{safeText(line)}</Text>
                          </View>
                        ))
                      ) : (
                        <Text style={s.paragraph}>{safeText(exp.description)}</Text>
                      ))}
                  </View>
                ))}
              </>
            )}

            {projects.length > 0 && (
              <>
                {renderSectionHeader('Projects')}
                {projects.map((project) => (
                  <View key={project.id} style={s.entry}>
                    <View style={s.entryHeader}>
                      <Text style={s.entryTitle}>{safeText(project.name)}</Text>
                      {project.link && (
                        <Text style={s.entryDate}>{safeText(project.link)}</Text>
                      )}
                    </View>
                    {project.description && (
                      <Text style={s.paragraph}>{safeText(project.description)}</Text>
                    )}
                    {project.technologies.length > 0 && (
                      <Text style={s.entryRole}>
                        Tech: {project.technologies.map((t) => safeText(t)).join(', ')}
                      </Text>
                    )}
                  </View>
                ))}
              </>
            )}
          </View>

          {/* RIGHT — dark grey sidebar */}
          <View style={s.sidebar}>
            {/* Avatar */}
            <View style={s.avatarWrap}>
              {personalInfo.avatar ? (
                <Image style={s.avatar} src={personalInfo.avatar} />
              ) : (
                <View style={s.avatar} />
              )}
            </View>

            {/* Contact info */}
            {personalInfo.phone && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {personalInfo.linkedin && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
              </View>
            )}
            {personalInfo.address && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
            {personalInfo.birthdate && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.birthdate)}</Text>
              </View>
            )}
            {personalInfo.gender && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.gender)}</Text>
              </View>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <>
                <View style={s.sideSectionTitleFirst}>
                  <View style={s.sideCircle} />
                  <Text style={s.sideSectionTitleText}>Skills</Text>
                </View>
                <View style={s.sideHairline} />
                {skills.map(renderSkillBar)}
              </>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <>
                <View style={s.sideSectionTitle}>
                  <View style={s.sideCircle} />
                  <Text style={s.sideSectionTitleText}>Certifications</Text>
                </View>
                <View style={s.sideHairline} />
                {certifications.map((cert) => (
                  <View key={cert.id} style={s.sideItem}>
                    <Text style={s.sideItemYear}>
                      {cert.date ? cert.date.split('-')[0] : ''}
                    </Text>
                    <Text style={s.sideItemText}>{safeText(cert.name)}</Text>
                  </View>
                ))}
              </>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <>
                <View style={s.sideSectionTitle}>
                  <View style={s.sideCircle} />
                  <Text style={s.sideSectionTitleText}>Languages</Text>
                </View>
                <View style={s.sideHairline} />
                {languages.map((lang) => (
                  <View key={lang.id} style={s.sideItem}>
                    <Text style={s.sideItemTextDim}>
                      {safeText(lang.name)}
                      {lang.level ? ` — ${safeText(lang.level)}` : ''}
                    </Text>
                  </View>
                ))}
              </>
            )}

            {/* Awards */}
            {awards.length > 0 && (
              <>
                <View style={s.sideSectionTitle}>
                  <View style={s.sideCircle} />
                  <Text style={s.sideSectionTitleText}>Awards & Honors</Text>
                </View>
                <View style={s.sideHairline} />
                {awards.map((award) => (
                  <View key={award.id} style={s.sideItem}>
                    <Text style={s.sideItemYear}>{safeText(award.year)}</Text>
                    <Text style={s.sideItemText}>{safeText(award.name)}</Text>
                  </View>
                ))}
              </>
            )}

            {/* Hobbies */}
            {hobbies.length > 0 && (
              <>
                <View style={s.sideSectionTitle}>
                  <View style={s.sideCircle} />
                  <Text style={s.sideSectionTitleText}>Hobbies</Text>
                </View>
                <View style={s.sideHairline} />
                {hobbies.map((hobby) => (
                  <View key={hobby.id} style={s.sideItem}>
                    <View style={s.contactIcon} />
                    <Text style={s.sideItemTextDim}>{safeText(hobby.name)}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};


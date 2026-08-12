// src/components/pdf/templates/rotterdam.tsx
// Template Rotterdam — phong cách editorial, 2 cột bất đối xứng, đậm chất ấn phẩm.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData } from '../../../types';
import type { CVThemeColors } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

// ==================== ROTTERDAM (EDITORIAL) TEMPLATE ====================
const getRotterdamStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, title: theme.primary }
    : { accent: '#b85c3c', title: '#343536' };
  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#343536',
    },
    // Left cream sidebar
    sidebar: {
      width: '33%',
      backgroundColor: '#e8dccf',
      paddingVertical: 24,
      paddingLeft: 22,
      paddingRight: 18,
    },
    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      borderWidth: 3,
      borderColor: '#ffffff',
      borderStyle: 'solid',
      marginBottom: 16,
      backgroundColor: '#d1bfa9',
    },
    sidebarNoAvatarDivider: {
      borderBottomWidth: 1,
      borderBottomColor: '#d1bfa9',
      borderBottomStyle: 'solid',
      marginTop: 16,
      marginBottom: 4,
    },
    // Right white main column
    main: {
      flex: 1,
      backgroundColor: '#ffffff',
      paddingVertical: 28,
      paddingLeft: 26,
      paddingRight: 28,
    },
    // Section headers (uppercase, letter-spaced)
    sideSectionTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      letterSpacing: 2,
      color: c.title,
      marginTop: 18,
      marginBottom: 8,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: 'bold',
      letterSpacing: 2,
      color: c.title,
      marginTop: 22,
      marginBottom: 10,
      borderBottomWidth: 2,
      borderBottomColor: '#343536',
      borderBottomStyle: 'solid',
      paddingBottom: 5,
    },
    sectionTitleFirst: {
      fontSize: 13,
      fontWeight: 'bold',
      letterSpacing: 2,
      color: c.title,
      marginTop: 0,
      marginBottom: 10,
      borderBottomWidth: 2,
      borderBottomColor: '#343536',
      borderBottomStyle: 'solid',
      paddingBottom: 5,
    },
    // Sidebar details
    sideContactItem: {
      fontSize: 9,
      color: '#343536',
      marginBottom: 4,
      lineHeight: 1.4,
    },
    sideLabel: {
      fontSize: 8,
      letterSpacing: 1.5,
      color: '#8a8177',
      marginTop: 14,
      marginBottom: 4,
      fontWeight: 'bold',
    },
    sideSkillRow: {
      marginBottom: 4,
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    sideSkillDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.accent,
      marginTop: 3,
      marginRight: 6,
    },
    sideSkillText: {
      fontSize: 9,
      color: '#343536',
    },
    sideSchool: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.title,
      marginBottom: 1,
    },
    sideDegree: {
      fontSize: 8,
      color: '#6b665e',
      marginBottom: 1,
    },
    sideYears: {
      fontSize: 8,
      color: c.accent,
      fontWeight: 'bold',
    },
    sideEduBlock: {
      marginBottom: 10,
    },
    sideDivider: {
      borderBottomWidth: 1,
      borderBottomColor: '#d1bfa9',
      borderBottomStyle: 'solid',
      marginVertical: 10,
    },
    // Name block in main column
    nameBlock: {
      marginBottom: 16,
    },
    name: {
      fontSize: 30,
      fontWeight: 'bold',
      color: c.title,
      letterSpacing: 1,
      marginBottom: 2,
    },
    title: {
      fontSize: 14,
      color: c.accent,
      letterSpacing: 1,
      marginBottom: 10,
    },
    hairline: {
      borderBottomWidth: 2,
      borderBottomColor: '#343536',
      borderBottomStyle: 'solid',
      marginBottom: 4,
    },
    contactRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      fontSize: 8,
      color: '#6b665e',
      marginTop: 8,
    },
    contactItem: {
      marginRight: 12,
      marginBottom: 2,
      fontSize: 8,
      color: '#6b665e',
    },
    // Body content in main column
    summary: {
      fontSize: 10,
      color: '#343536',
      lineHeight: 1.6,
      marginTop: 2,
    },
    // Experience / education / project items
    item: {
      marginBottom: 14,
    },
    itemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 3,
    },
    itemTitle: {
      fontWeight: 'bold',
      fontSize: 11,
      color: c.title,
    },
    itemSubtitle: {
      fontSize: 10,
      color: c.accent,
    },
    itemDate: {
      fontSize: 8,
      color: '#8a8177',
    },
    itemDesc: {
      fontSize: 9,
      color: '#4a4a4a',
      lineHeight: 1.5,
      marginTop: 2,
    },
    // Small bullet list for achievements
    bulletRow: {
      flexDirection: 'row',
      marginTop: 2,
    },
    bulletMark: {
      width: 5,
      height: 5,
      backgroundColor: c.accent,
      marginTop: 4,
      marginRight: 6,
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: '#4a4a4a',
      lineHeight: 1.5,
    },
  });
};

export const renderRotterdamLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getRotterdamStyles(theme);
  const { personalInfo, summary, education, experience, skills, projects, certifications = [], awards = [], languages = [], hobbies = [] } = data;

  const toLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* LEFT — cream sidebar */}
        <View style={s.sidebar}>
          {personalInfo.avatar ? (
            <Image style={s.avatar} src={personalInfo.avatar} />
          ) : (
            <View style={s.sidebarNoAvatarDivider} />
          )}
          {personalInfo.phone && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.phone)}</Text>
          )}
          {personalInfo.email && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.email)}</Text>
          )}
          {personalInfo.address && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.address)}</Text>
          )}
          {personalInfo.website && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.website)}</Text>
          )}
          {personalInfo.linkedin && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.linkedin)}</Text>
          )}
          {personalInfo.github && (
            <Text style={s.sideContactItem}>{safeText(personalInfo.github)}</Text>
          )}

          {education.length > 0 && (
            <>
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>EDUCATION</Text>
              {education.map((edu) => (
                <View key={edu.id} style={s.sideEduBlock}>
                  <Text style={s.sideSchool}>{safeText(edu.degree)}</Text>
                  <Text style={s.sideDegree}>{safeText(edu.institution)}</Text>
                  <Text style={s.sideYears}>
                    {edu.endDate ? formatDate(edu.endDate) : ''}
                  </Text>
                </View>
              ))}
            </>
          )}

          {skills.length > 0 && (
            <>
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>SKILLS</Text>
              {skills.map((skill) => (
                <View key={skill.id} style={s.sideSkillRow}>
                  <View style={s.sideSkillDot} />
                  <Text style={s.sideSkillText}>{safeText(skill.name)}</Text>
                </View>
              ))}
            </>
          )}

          {certifications.length > 0 && (
            <>
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>CERTIFICATIONS</Text>
              {certifications.map((cert) => (
                <View key={cert.id} style={s.sideSkillRow}>
                  <View style={s.sideSkillDot} />
                  <Text style={s.sideSkillText}>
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
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>LANGUAGES</Text>
              {languages.map((lang) => (
                <View key={lang.id} style={s.sideSkillRow}>
                  <View style={s.sideSkillDot} />
                  <Text style={s.sideSkillText}>
                    {safeText(lang.name)}
                    {lang.level ? ` — ${safeText(lang.level)}` : ''}
                  </Text>
                </View>
              ))}
            </>
          )}

          {awards.length > 0 && (
            <>
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>AWARDS</Text>
              {awards.map((award) => (
                <View key={award.id} style={s.sideSkillRow}>
                  <View style={s.sideSkillDot} />
                  <Text style={s.sideSkillText}>
                    {safeText(award.name)}
                    {award.organizer ? ` — ${safeText(award.organizer)}` : ''}
                    {award.year ? ` · ${safeText(award.year)}` : ''}
                  </Text>
                </View>
              ))}
            </>
          )}

          {hobbies.length > 0 && (
            <>
              <View style={s.sideDivider} />
              <Text style={s.sideSectionTitle}>INTERESTS</Text>
              {hobbies.map((hobby) => (
                <View key={hobby.id} style={s.sideSkillRow}>
                  <View style={s.sideSkillDot} />
                  <Text style={s.sideSkillText}>
                    {hobby.icon ? `${safeText(hobby.icon)} ` : ''}{safeText(hobby.name)}
                  </Text>
                </View>
              ))}
            </>
          )}
        </View>

        {/* RIGHT — white main column */}
        <View style={s.main}>
          {/* Name / title block */}
          <View style={s.nameBlock}>
            <Text style={s.name}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
            <View style={s.hairline} />
            <Text style={s.title}>{safeText(personalInfo.title) || ''}</Text>
            <View style={s.contactRow}>
              {(personalInfo.phone || personalInfo.email) && (
                <Text style={s.contactItem}>
                  {[personalInfo.phone, personalInfo.email]
                    .filter(Boolean)
                    .map(safeText)
                    .join('  |  ')}
                </Text>
              )}
            </View>
          </View>

          {summary && (
            <>
              <Text style={s.sectionTitleFirst}>ABOUT</Text>
              <Text style={s.summary}>{safeText(summary)}</Text>
            </>
          )}

          {experience.length > 0 && (
            <>
              <Text style={s.sectionTitle}>EXPERIENCE</Text>
              {experience.map((exp) => (
                <View key={exp.id} style={s.item}>
                  <View style={s.itemHeader}>
                    <View>
                      <Text style={s.itemTitle}>{safeText(exp.position)}</Text>
                      {exp.company && (
                        <Text style={s.itemSubtitle}>{safeText(exp.company)}</Text>
                      )}
                    </View>
                    {(exp.startDate || exp.endDate) && (
                      <Text style={s.itemDate}>
                        {exp.startDate ? formatDate(exp.startDate) : ''} —
                        {exp.endDate ? ` ${formatDate(exp.endDate)}` : ' Present'}
                      </Text>
                    )}
                  </View>
                  {exp.description &&
                    (toLines(exp.description).length > 1 ? (
                      toLines(exp.description).map((line, i) => (
                        <View key={i} style={s.bulletRow}>
                          <View style={s.bulletMark} />
                          <Text style={s.bulletText}>{safeText(line)}</Text>
                        </View>
                      ))
                    ) : (
                      <Text style={s.itemDesc}>{safeText(exp.description)}</Text>
                    ))}
                </View>
              ))}
            </>
          )}

          {projects.length > 0 && (
            <>
              <Text style={s.sectionTitle}>PROJECTS</Text>
              {projects.map((project) => (
                <View key={project.id} style={s.item}>
                  <View style={s.itemHeader}>
                    <Text style={s.itemTitle}>{safeText(project.name)}</Text>
                    {project.link && (
                      <Text style={s.itemDate}>{safeText(project.link)}</Text>
                    )}
                  </View>
                  {project.description && (
                    <Text style={s.itemDesc}>{safeText(project.description)}</Text>
                  )}
                  {project.technologies.length > 0 && (
                    <Text style={s.itemDesc}>
                      Tech: {project.technologies.map((t) => safeText(t)).join(', ')}
                    </Text>
                  )}
                </View>
              ))}
            </>
          )}
        </View>
      </Page>
    </Document>
  );
};


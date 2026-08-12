// src/components/pdf/templates/mau72.tsx
// Template Mẫu 72 — header xanh lá nổi bật cùng thanh đo kỹ năng.
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import type { CVThemeColors } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

const getMau72Styles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, heading: theme.primary, bar: theme.accent }
    : { accent: '#f2a900', heading: '#0f4c3c', bar: '#2c7a62' };
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#22312c',
    },
    // Dark green header band
    headerBand: {
      backgroundColor: '#0f4c3c',
      paddingHorizontal: 34,
      paddingVertical: 24,
    },
    name: {
      fontSize: 30,
      fontWeight: 'bold',
      color: '#ffffff',
      letterSpacing: 1,
      marginBottom: 4,
      textTransform: 'uppercase',
    },
    title: {
      fontSize: 13,
      color: '#cfe3da',
      letterSpacing: 0.5,
      marginBottom: 14,
    },
    headerLine: {
      borderBottomWidth: 2,
      borderBottomColor: c.accent,
      borderBottomStyle: 'solid',
      marginBottom: 14,
      width: '100%',
    },
    contactRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
      marginBottom: 4,
    },
    contactIcon: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: c.accent,
      marginRight: 6,
    },
    contactText: {
      fontSize: 9,
      color: '#dcefe7',
    },
    // Body
    body: {
      flexDirection: 'row',
      width: '100%',
    },
    // Left tinted sidebar
    sidebar: {
      width: '30%',
      backgroundColor: '#eef6f0',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 30,
    },
    // Right main content
    main: {
      flex: 1,
      paddingHorizontal: 22,
      paddingTop: 18,
      paddingBottom: 30,
    },
    sideSectionTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.heading,
      textTransform: 'uppercase',
      marginBottom: 10,
      marginTop: 16,
    },
    sideSectionTitleFirst: {
      fontSize: 11,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.heading,
      textTransform: 'uppercase',
      marginBottom: 10,
      marginTop: 0,
    },
    // Skill levels rendered as horizontal bars
    skillBlock: {
      marginBottom: 8,
    },
    skillLabel: {
      fontSize: 8,
      color: '#3b4c45',
      marginBottom: 3,
    },
    skillBarTrack: {
      width: '100%',
      height: 5,
      backgroundColor: '#d8e6de',
      borderRadius: 3,
    },
    skillBarFill: {
      height: 5,
      backgroundColor: c.bar,
      borderRadius: 3,
    },
    sideDivider: {
      borderBottomWidth: 1,
      borderBottomColor: '#d8e6de',
      borderBottomStyle: 'solid',
      marginVertical: 12,
    },
    sideLabel: {
      fontSize: 8,
      color: '#5d6f67',
      marginBottom: 1,
    },
    sideValue: {
      fontSize: 9,
      color: '#22312c',
      marginBottom: 2,
    },
    sideEduBlock: {
      marginBottom: 10,
    },
    sideEduDegree: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.heading,
      marginBottom: 1,
    },
    sideEduSchool: {
      fontSize: 8,
      color: '#5d6f67',
      marginBottom: 1,
    },
    sideEduYear: {
      fontSize: 8,
      color: c.bar,
      fontWeight: 'bold',
    },
    // Main column section title (with accent bar + label)
    sectionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16,
      marginBottom: 10,
    },
    sectionTitleFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 0,
      marginBottom: 10,
    },
    sectionTitleBar: {
      width: 4,
      height: 14,
      backgroundColor: c.accent,
      marginRight: 8,
    },
    sectionTitleText: {
      fontSize: 12,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.heading,
      textTransform: 'uppercase',
    },
    sectionHairline: {
      borderBottomWidth: 1,
      borderBottomColor: '#e1ebe5',
      borderBottomStyle: 'solid',
      marginBottom: 12,
      marginTop: -4,
    },
    summary: {
      fontSize: 10,
      color: '#22312c',
      lineHeight: 1.55,
      marginTop: 2,
    },
    item: {
      marginBottom: 14,
    },
    itemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 3,
    },
    itemLeft: {
      flex: 1,
      paddingRight: 8,
    },
    itemTitle: {
      fontWeight: 'bold',
      fontSize: 11,
      color: c.heading,
    },
    itemSubtitle: {
      fontSize: 10,
      color: c.bar,
      marginTop: 1,
    },
    itemDate: {
      fontSize: 8,
      color: '#7b8b84',
    },
    itemDesc: {
      fontSize: 9,
      color: '#44554e',
      lineHeight: 1.5,
      marginTop: 2,
    },
    bulletRow: {
      flexDirection: 'row',
      marginTop: 2,
    },
    bulletMark: {
      width: 4,
      height: 4,
      backgroundColor: c.accent,
      marginTop: 4,
      marginRight: 6,
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: '#44554e',
      lineHeight: 1.5,
    },
    projectTech: {
      fontSize: 8,
      color: '#7b8b84',
      marginTop: 1,
    },
  });
};


export const renderMau72Layout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getMau72Styles(theme);
  const { personalInfo, summary, education, experience, skills, projects, certifications = [], awards = [], languages = [], hobbies = [] } = data;

  const toLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Render a skill as a horizontal measurement bar (fill proportional to level 1..5)
  const renderSkillBar = (skill: Skill) => {
    const level = Math.max(1, Math.min(skill.level ?? 3, 5));
    const pct = `${(level / 5) * 100}%`;
    return (
      <View key={skill.id} style={s.skillBlock}>
        <Text style={s.skillLabel}>{safeText(skill.name)}</Text>
        <View style={s.skillBarTrack}>
          <View style={[s.skillBarFill, { width: pct }]} />
        </View>
      </View>
    );
  };

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== HEADER BAND ===== */}
        <View style={s.headerBand}>
          <Text style={s.name}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
          <Text style={s.title}>{safeText(personalInfo.title) || ''}</Text>
          <View style={s.headerLine} />
          <View style={s.contactRow}>
            {personalInfo.phone && (
              <View style={s.contactItem}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactItem}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {personalInfo.address && (
              <View style={s.contactItem}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
            {personalInfo.website && (
              <View style={s.contactItem}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
              </View>
            )}
            {personalInfo.linkedin && (
              <View style={s.contactItem}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
              </View>
            )}
          </View>
        </View>

        {/* ===== BODY — two columns ===== */}
        <View style={s.body}>
          {/* LEFT — tinted sidebar */}
          <View style={s.sidebar}>
            {skills.length > 0 && (
              <>
                <Text style={s.sideSectionTitleFirst}>SKILLS</Text>
                {skills.map(renderSkillBar)}
              </>
            )}

            {languages.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.sideSectionTitle}>LANGUAGES</Text>
                {languages.map((lang) => (
                  <View key={lang.id} style={s.sideEduBlock}>
                    <Text style={s.sideEduDegree}>{safeText(lang.name)}</Text>
                    <Text style={s.sideEduSchool}>{safeText(lang.level)}</Text>
                  </View>
                ))}
              </>
            )}

            {certifications.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.sideSectionTitle}>CERTIFICATIONS</Text>
                {certifications.map((cert) => (
                  <View key={cert.id} style={s.sideEduBlock}>
                    <Text style={s.sideEduDegree}>{safeText(cert.name)}</Text>
                    <Text style={s.sideEduSchool}>
                      {[cert.issuer, cert.date ? cert.date.split('-')[0] : '']
                        .filter(Boolean)
                        .map(safeText)
                        .join(' · ')}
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
                  <View key={award.id} style={s.sideEduBlock}>
                    <Text style={s.sideEduDegree}>{safeText(award.name)}</Text>
                    <Text style={s.sideEduSchool}>
                      {[award.organizer, award.year]
                        .filter(Boolean)
                        .map(safeText)
                        .join(' · ')}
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
                  <View key={hobby.id} style={s.sideEduBlock}>
                    <Text style={s.sideEduDegree}>
                      {hobby.icon ? `${safeText(hobby.icon)} ` : ''}{safeText(hobby.name)}
                    </Text>
                    {hobby.description && (
                      <Text style={s.sideEduSchool}>{safeText(hobby.description)}</Text>
                    )}
                  </View>
                ))}
              </>
            )}

            {education.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.sideSectionTitle}>EDUCATION</Text>
                {education.map((edu) => (
                  <View key={edu.id} style={s.sideEduBlock}>
                    <Text style={s.sideEduDegree}>{safeText(edu.degree)}</Text>
                    <Text style={s.sideEduSchool}>{safeText(edu.institution)}</Text>
                    <Text style={s.sideEduYear}>
                      {edu.endDate ? formatDate(edu.endDate) : ''}
                    </Text>
                  </View>
                ))}
              </>
            )}

            {personalInfo.github && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.sideSectionTitle}>GITHUB</Text>
                <Text style={s.sideValue}>{safeText(personalInfo.github)}</Text>
              </>
            )}
          </View>

          {/* RIGHT — main content */}
          <View style={s.main}>
            {summary && (
              <>
                <View style={s.sectionTitleFirst}>
                  <View style={s.sectionTitleBar} />
                  <Text style={s.sectionTitleText}>PROFILE</Text>
                </View>
                <View style={s.sectionHairline} />
                <Text style={s.summary}>{safeText(summary)}</Text>
              </>
            )}

            {experience.length > 0 && (
              <>
                <View style={s.sectionTitle}>
                  <View style={s.sectionTitleBar} />
                  <Text style={s.sectionTitleText}>EXPERIENCE</Text>
                </View>
                <View style={s.sectionHairline} />
                {experience.map((exp) => (
                  <View key={exp.id} style={s.item}>
                    <View style={s.itemHeader}>
                      <View style={s.itemLeft}>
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
                <View style={s.sectionTitle}>
                  <View style={s.sectionTitleBar} />
                  <Text style={s.sectionTitleText}>PROJECTS</Text>
                </View>
                <View style={s.sectionHairline} />
                {projects.map((project) => (
                  <View key={project.id} style={s.item}>
                    <View style={s.itemHeader}>
                      <View style={s.itemLeft}>
                        <Text style={s.itemTitle}>{safeText(project.name)}</Text>
                        {project.link && (
                          <Text style={s.itemSubtitle}>{safeText(project.link)}</Text>
                        )}
                      </View>
                    </View>
                    {project.description && (
                      <Text style={s.itemDesc}>{safeText(project.description)}</Text>
                    )}
                    {project.technologies.length > 0 && (
                      <Text style={s.projectTech}>
                        Tech: {project.technologies.map((t) => safeText(t)).join(', ')}
                      </Text>
                    )}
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


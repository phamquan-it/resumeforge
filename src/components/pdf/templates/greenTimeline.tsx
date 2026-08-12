// src/components/pdf/templates/greenTimeline.tsx
// Template Xanh lá Timeline — CV doanh nghiệp 2 cột bất đối xứng, tiêu đề gắn viên thuốc trên timeline.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import type { CVThemeColors } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

const getGreenTimelineStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, title: theme.primary, accent2: theme.accent }
    : { accent: '#1e5631', title: '#1e5631', accent2: '#3a7d44' };
  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
    },
    // ---- LEFT NARROW COLUMN (30-35%) ----
    left: {
      width: '32%',
      backgroundColor: '#ffffff',
      paddingTop: 30,
      paddingBottom: 30,
      alignItems: 'center',
    },
    leftInner: {
      width: '100%',
      paddingHorizontal: 20,
    },
    // Circular avatar with multi-layer thick ring
    avatarWrap: {
      alignItems: 'center',
      marginBottom: 14,
    },
    avatarOuter: {
      width: 116,
      height: 116,
      borderRadius: 58,
      backgroundColor: '#e8f0ea',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 6,
      borderColor: c.accent,
      borderStyle: 'solid',
    },
    avatarMiddle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: c.accent2,
      borderStyle: 'solid',
    },
    avatarInner: {
      width: 94,
      height: 94,
      borderRadius: 47,
      overflow: 'hidden',
    },
    avatarImg: {
      width: 94,
      height: 94,
      borderRadius: 47,
    },
    // Name / title block
    nameBlock: {
      alignItems: 'center',
      marginBottom: 14,
    },
    name: {
      fontSize: 20,
      fontWeight: 'bold',
      color: c.title,
      textAlign: 'center',
      lineHeight: 1.2,
      marginBottom: 3,
    },
    title: {
      fontSize: 11,
      color: c.accent2,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 10,
    },
    titleHairline: {
      width: 34,
      borderBottomWidth: 2,
      borderBottomColor: c.accent,
      borderBottomStyle: 'solid',
    },
    // Grey contact block
    contactBlock: {
      backgroundColor: '#f2f2f2',
      borderRadius: 8,
      paddingHorizontal: 14,
      paddingVertical: 14,
      marginBottom: 18,
    },
    contactRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 8,
    },
    contactIcon: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: c.accent,
      marginTop: 3,
      marginRight: 8,
    },
    contactText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.4,
    },
    // Left section title (uppercase, green)
    leftSectionTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      letterSpacing: 1.5,
      color: c.title,
      textTransform: 'uppercase',
      marginBottom: 10,
      marginTop: 16,
    },
    sideDivider: {
      borderBottomWidth: 1,
      borderBottomColor: '#e0e0e0',
      borderBottomStyle: 'solid',
      marginVertical: 12,
      width: '100%',
    },
    // Skill: name + row of round level dots
    skillBlock: {
      marginBottom: 10,
    },
    skillLabel: {
      fontSize: 9,
      fontWeight: 'bold',
      color: '#1a1a1a',
      marginBottom: 4,
    },
    skillDots: {
      flexDirection: 'row',
    },
    skillDot: {
      width: 9,
      height: 9,
      borderRadius: 4.5,
      marginRight: 5,
    },
    skillDotOn: {
      backgroundColor: c.accent,
    },
    skillDotOff: {
      backgroundColor: '#cfd8d3',
    },
    // Left list items (certificates, awards) — year + text
    leftItem: {
      flexDirection: 'row',
      marginBottom: 6,
    },
    leftItemYear: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.title,
      width: 34,
      marginRight: 8,
    },
    leftItemText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.4,
    },
    leftBulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 4,
    },
    leftBulletDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.accent2,
      marginTop: 3,
      marginRight: 6,
    },
    leftBulletText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.4,
    },

    // ---- RIGHT COLUMN (65-70%) ----
    main: {
      flex: 1,
      backgroundColor: '#ffffff',
      paddingTop: 30,
      paddingBottom: 30,
      paddingRight: 26,
      paddingLeft: 20,
    },
    // Section header: pill bar overlapping the divider line
    sectionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 12,
    },
    sectionTitleFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 0,
      marginBottom: 12,
    },
    sectionPill: {
      width: 58,
      height: 16,
      borderRadius: 8,
      backgroundColor: c.accent,
      marginRight: 12,
    },
    sectionTitleText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: c.title,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    sectionHairline: {
      borderBottomWidth: 1,
      borderBottomColor: '#d9d9d9',
      borderBottomStyle: 'solid',
      marginBottom: 12,
      marginTop: -4,
    },
    // Summary paragraph
    paragraph: {
      fontSize: 9.5,
      color: '#1a1a1a',
      lineHeight: 1.6,
      marginBottom: 4,
    },
    // Experience / education entries
    entry: {
      marginBottom: 16,
    },
    entryDate: {
      fontSize: 9,
      color: c.accent2,
      fontWeight: 'bold',
      marginBottom: 3,
    },
    entryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    entryOrg: {
      fontWeight: 'bold',
      fontSize: 11,
      color: '#1a1a1a',
    },
    entrySep: {
      fontSize: 11,
      color: '#8a8a8a',
      marginHorizontal: 6,
    },
    entryRole: {
      fontSize: 10,
      color: c.accent2,
      fontWeight: 'bold',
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
      color: '#1a1a1a',
      lineHeight: 1.55,
    },
  });
};

export const renderGreenTimelineLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getGreenTimelineStyles(theme);
  const {
    personalInfo, summary, objective, education, experience, skills,
    projects, certifications = [], awards = [], languages = [], hobbies = [],
  } = data;

  const toLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Render a skill with a row of up to 5 round level dots
  const renderSkillDots = (skill: Skill) => {
    const level = Math.max(1, Math.min(skill.level ?? 3, 5));
    return (
      <View key={skill.id} style={s.skillBlock}>
        <Text style={s.skillLabel}>{safeText(skill.name)}</Text>
        <View style={s.skillDots}>
          {[1, 2, 3, 4, 5].map((i) => (
            <View
              key={i}
              style={[s.skillDot, i <= level ? s.skillDotOn : s.skillDotOff]}
            />
          ))}
        </View>
      </View>
    );
  };

  // Render a section header whose pill overlaps the left divider line
  const renderSectionTitle = (title: string, first = false) => (
    <View style={first ? s.sectionTitleFirst : s.sectionTitle}>
      <View style={s.sectionPill} />
      <Text style={s.sectionTitleText}>{title}</Text>
    </View>
  );

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== LEFT NARROW COLUMN ===== */}
        <View style={s.left}>
          <View style={s.leftInner}>
            {/* Avatar with layered ring */}
            <View style={s.avatarWrap}>
              {personalInfo.avatar ? (
                <View style={s.avatarOuter}>
                  <View style={s.avatarMiddle}>
                    <View style={s.avatarInner}>
                      <Image style={s.avatarImg} src={personalInfo.avatar} />
                    </View>
                  </View>
                </View>
              ) : (
                <View style={s.avatarOuter}>
                  <View style={s.avatarMiddle}>
                    <View style={s.avatarInner} />
                  </View>
                </View>
              )}
            </View>

            {/* Name + title */}
            <View style={s.nameBlock}>
              <Text style={s.name}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
              <Text style={s.title}>{safeText(personalInfo.title) || ''}</Text>
              <View style={s.titleHairline} />
            </View>

            {/* Grey contact block */}
            <View style={s.contactBlock}>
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
              {personalInfo.address && (
                <View style={s.contactRow}>
                  <View style={s.contactIcon} />
                  <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
                </View>
              )}
              {personalInfo.website && (
                <View style={s.contactRow}>
                  <View style={s.contactIcon} />
                  <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
                </View>
              )}
              {personalInfo.linkedin && (
                <View style={s.contactRow}>
                  <View style={s.contactIcon} />
                  <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
                </View>
              )}
              {personalInfo.github && (
                <View style={s.contactRow}>
                  <View style={s.contactIcon} />
                  <Text style={s.contactText}>{safeText(personalInfo.github)}</Text>
                </View>
              )}
            </View>

            {/* Skills */}
            {skills.length > 0 && (
              <>
                <Text style={s.leftSectionTitle}>Skills</Text>
                {skills.map(renderSkillDots)}
              </>
            )}

            {/* Certifications grouped by year */}
            {certifications.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.leftSectionTitle}>Certifications</Text>
                {certifications.map((cert) => (
                  <View key={cert.id} style={s.leftItem}>
                    <Text style={s.leftItemYear}>
                      {cert.date ? cert.date.split('-')[0] : ''}
                    </Text>
                    <Text style={s.leftItemText}>{safeText(cert.name)}</Text>
                  </View>
                ))}
              </>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.leftSectionTitle}>Languages</Text>
                {languages.map((lang) => (
                  <View key={lang.id} style={s.leftBulletRow}>
                    <View style={s.leftBulletDot} />
                    <Text style={s.leftBulletText}>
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
                <View style={s.sideDivider} />
                <Text style={s.leftSectionTitle}>Awards</Text>
                {awards.map((award) => (
                  <View key={award.id} style={s.leftItem}>
                    <Text style={s.leftItemYear}>
                      {safeText(award.year) || ''}
                    </Text>
                    <Text style={s.leftItemText}>
                      {safeText(award.name)}
                      {award.organizer ? ` — ${safeText(award.organizer)}` : ''}
                    </Text>
                  </View>
                ))}
              </>
            )}

            {/* Hobbies */}
            {hobbies.length > 0 && (
              <>
                <View style={s.sideDivider} />
                <Text style={s.leftSectionTitle}>Hobbies</Text>
                {hobbies.map((hobby) => (
                  <View key={hobby.id} style={s.leftBulletRow}>
                    <View style={s.leftBulletDot} />
                    <Text style={s.leftBulletText}>{safeText(hobby.name)}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>

        {/* ===== RIGHT MAIN COLUMN ===== */}
        <View style={s.main}>
          {objective && (
            <>
              {renderSectionTitle('Objective', true)}
              <View style={s.sectionHairline} />
              <Text style={s.paragraph}>{safeText(objective)}</Text>
            </>
          )}

          {summary && (
            <>
              {renderSectionTitle('Summary')}
              <View style={s.sectionHairline} />
              <Text style={s.paragraph}>{safeText(summary)}</Text>
            </>
          )}

          {education.length > 0 && (
            <>
              {renderSectionTitle('Education')}
              <View style={s.sectionHairline} />
              {education.map((edu) => (
                <View key={edu.id} style={s.entry}>
                  <Text style={s.entryDate}>
                    {edu.startDate ? formatDate(edu.startDate) : ''}
                    {edu.endDate ? ` — ${formatDate(edu.endDate)}` : ''}
                  </Text>
                  <View style={s.entryHeader}>
                    <Text style={s.entryOrg}>{safeText(edu.institution)}</Text>
                    {edu.field && (
                      <>
                        <Text style={s.entrySep}>|</Text>
                        <Text style={s.entryRole}>{safeText(edu.degree)}, {safeText(edu.field)}</Text>
                      </>
                    )}
                  </View>
                  {edu.description && (
                    <Text style={s.paragraph}>{safeText(edu.description)}</Text>
                  )}
                </View>
              ))}
            </>
          )}

          {experience.length > 0 && (
            <>
              {renderSectionTitle('Experience')}
              <View style={s.sectionHairline} />
              {experience.map((exp) => (
                <View key={exp.id} style={s.entry}>
                  <Text style={s.entryDate}>
                    {exp.startDate ? formatDate(exp.startDate) : ''}
                    {exp.endDate ? ` — ${formatDate(exp.endDate)}` : ' — Present'}
                  </Text>
                  <View style={s.entryHeader}>
                    <Text style={s.entryOrg}>{safeText(exp.company)}</Text>
                    {exp.position && (
                      <>
                        <Text style={s.entrySep}>|</Text>
                        <Text style={s.entryRole}>{safeText(exp.position)}</Text>
                      </>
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
                      <Text style={s.paragraph}>{safeText(exp.description)}</Text>
                    ))}
                </View>
              ))}
            </>
          )}

          {projects.length > 0 && (
            <>
              {renderSectionTitle('Projects')}
              <View style={s.sectionHairline} />
              {projects.map((project) => (
                <View key={project.id} style={s.entry}>
                  <View style={s.entryHeader}>
                    <Text style={s.entryOrg}>{safeText(project.name)}</Text>
                    {project.link && (
                      <>
                        <Text style={s.entrySep}>|</Text>
                        <Text style={s.entryRole}>{safeText(project.link)}</Text>
                      </>
                    )}
                  </View>
                  {project.description && (
                    <Text style={s.paragraph}>{safeText(project.description)}</Text>
                  )}
                  {project.technologies.length > 0 && (
                    <Text style={s.entryDate}>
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


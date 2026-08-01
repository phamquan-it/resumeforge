// src/components/pdf/templates/orangeRight.tsx
// Template Cam lệch phải — 2 cột lệch phải, thanh tiêu đề bo tròn màu cam + chấm trắng đầu thanh.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData } from '../../../types';
import type { CVThemeColors } from '../../../types/template.types';
import { formatDate, safeText } from '../helpers';

// ==================== ORANGE RIGHT (2-COLUMN, PORTRAIT SIDEBAR) TEMPLATE ====================
const getOrangeRightStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, title: theme.primary }
    : { accent: '#e8721e', title: '#1a1a1a' };
  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
    },
    // ---- LEFT WIDE COLUMN (experience) ----
    left: {
      flex: 1,
      backgroundColor: '#ffffff',
      paddingHorizontal: 26,
      paddingTop: 28,
      paddingBottom: 30,
    },
    // Pill header: orange rounded bar, white dot at left, title right-aligned
    pillRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 16,
    },
    pillRowFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 0,
      marginBottom: 16,
    },
    pillTrack: {
      flex: 1,
      height: 24,
      borderRadius: 12,
      backgroundColor: c.accent,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
    },
    pillDot: {
      width: 9,
      height: 9,
      borderRadius: 4.5,
      backgroundColor: '#ffffff',
      marginRight: 8,
    },
    pillTitle: {
      flex: 1,
      fontSize: 13,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'right',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    // Education entry: horizontal row
    eduEntry: {
      marginBottom: 18,
    },
    eduTopRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    eduField: {
      flex: 1,
      fontSize: 11,
      fontWeight: 'bold',
      color: c.title,
    },
    eduDividerV: {
      width: 1,
      height: 12,
      backgroundColor: c.accent,
      marginHorizontal: 10,
    },
    eduPeriod: {
      fontSize: 9,
      color: c.accent,
      fontWeight: 'bold',
      textAlign: 'right',
    },
    eduSchool: {
      fontSize: 10,
      color: c.title,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 3,
    },
    bulletMark: {
      width: 3,
      height: 3,
      borderRadius: 1.5,
      backgroundColor: c.accent,
      marginTop: 4,
      marginRight: 7,
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.5,
    },
    // Experience entry
    expEntry: {
      marginBottom: 20,
    },
    expTopRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: 3,
    },
    expPosition: {
      flex: 1,
      fontSize: 11,
      fontWeight: 'bold',
      color: c.title,
    },
    expDividerV: {
      width: 1,
      height: 12,
      backgroundColor: c.accent,
      marginHorizontal: 10,
    },
    expPeriod: {
      fontSize: 9,
      color: c.accent,
      fontWeight: 'bold',
      textAlign: 'right',
    },
    expCompany: {
      fontSize: 11,
      color: c.title,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 6,
    },
    bodyText: {
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.5,
      marginBottom: 4,
      textAlign: 'center',
    },
    // Year + short description (certifications / awards)
    yearItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 6,
    },
    yearLabel: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.accent,
      width: 30,
      marginRight: 8,
    },
    yearText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.4,
    },

    // ---- RIGHT NARROW COLUMN (profile) ----
    right: {
      width: '33%',
      backgroundColor: '#ffffff',
      paddingHorizontal: 16,
      paddingTop: 24,
      paddingBottom: 30,
      borderLeft: '1 solid #f0f0f0',
    },
    avatarWrap: {
      alignItems: 'center',
      marginBottom: 14,
    },
    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: '#ececec',
    },
    name: {
      fontSize: 22,
      fontWeight: 'bold',
      color: c.title,
      textAlign: 'center',
      lineHeight: 1.15,
      marginBottom: 3,
    },
    title: {
      fontSize: 11,
      color: c.accent,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 18,
    },
    // Plain dark bold section header (no pill) for "Thông tin cá nhân"
    plainTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: c.title,
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 10,
      marginTop: 18,
    },
    contactRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 9,
    },
    contactIcon: {
      width: 9,
      height: 9,
      borderRadius: 4.5,
      borderWidth: 1,
      borderColor: '#1a1a1a',
      borderStyle: 'solid',
      marginTop: 3,
      marginRight: 9,
    },
    contactText: {
      flex: 1,
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.4,
    },
    // Pill header reused for objective / skills in right column
    rightPillTrack: {
      height: 22,
      borderRadius: 11,
      backgroundColor: c.accent,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 9,
      marginTop: 20,
      marginBottom: 12,
    },
    rightPillTitle: {
      flex: 1,
      fontSize: 12,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'right',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    paragraphJustify: {
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.6,
      textAlign: 'justify',
      marginBottom: 4,
    },
    paragraph: {
      fontSize: 9,
      color: '#1a1a1a',
      lineHeight: 1.6,
      marginBottom: 12,
    },
  });
};

export const renderOrangeRightLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getOrangeRightStyles(theme);
  const cTitle = theme ? theme.primary : '#1a1a1a';
  const {
    personalInfo, summary, objective, education, experience, skills,
    projects, certifications = [], awards = [], languages = [], hobbies = [],
  } = data;

  const toLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Period helper
  const period = (start?: string, end?: string) => {
    const s0 = start ? formatDate(start) : '';
    const e0 = end ? formatDate(end) : 'Present';
    return [s0, e0].filter(Boolean).join(' — ');
  };

  // Left column pill header
  const pill = (title: string, first = false) => (
    <View style={first ? s.pillRowFirst : s.pillRow}>
      <View style={s.pillTrack}>
        <View style={s.pillDot} />
        <Text style={s.pillTitle}>{title}</Text>
      </View>
    </View>
  );

  // Bullet list renderer
  const bullets = (text: string) =>
    toLines(text).map((line, i) => (
      <View key={i} style={s.bulletRow}>
        <View style={s.bulletMark} />
        <Text style={s.bulletText}>{safeText(line)}</Text>
      </View>
    ));

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== LEFT — experience column ===== */}
        <View style={s.left}>
          {/* Education */}
          {education.length > 0 && (
            <>
              {pill('Education', true)}
              {education.map((edu) => (
                <View key={edu.id} style={s.eduEntry}>
                  <View style={s.eduTopRow}>
                    <Text style={s.eduField}>{safeText(edu.field || edu.degree)}</Text>
                    <View style={s.eduDividerV} />
                    <Text style={s.eduPeriod}>{period(edu.startDate, edu.endDate)}</Text>
                  </View>
                  <Text style={s.eduSchool}>{safeText(edu.institution)}</Text>
                  {edu.description &&
                    (toLines(edu.description).length > 1
                      ? bullets(edu.description)
                      : <Text style={s.bulletText}>{safeText(edu.description)}</Text>)}
                </View>
              ))}
            </>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <>
              {pill('Work Experience')}
              {experience.map((exp) => (
                <View key={exp.id} style={s.expEntry}>
                  <View style={s.expTopRow}>
                    <Text style={s.expPosition}>{safeText(exp.position)}</Text>
                    <View style={s.expDividerV} />
                    <Text style={s.expPeriod}>{period(exp.startDate, exp.endDate)}</Text>
                  </View>
                  <Text style={s.expCompany}>{safeText(exp.company)}</Text>
                  {exp.description &&
                    (toLines(exp.description).length > 1
                      ? toLines(exp.description).map((line, i) => (
                          <View key={i} style={{ alignItems: 'center', marginBottom: 3 }}>
                            <Text style={s.bodyText}>{safeText(line)}</Text>
                          </View>
                        ))
                      : <Text style={s.bodyText}>{safeText(exp.description)}</Text>)}
                </View>
              ))}
            </>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <>
              {pill('Certifications')}
              {certifications.map((cert) => (
                <View key={cert.id} style={s.yearItem}>
                  <Text style={s.yearLabel}>{cert.date ? cert.date.split('-')[0] : ''}</Text>
                  <Text style={s.yearText}>{safeText(cert.name)}</Text>
                </View>
              ))}
            </>
          )}

          {/* Awards / Danh hiệu (thay cho "Hoạt động" chưa có data) */}
          {awards.length > 0 && (
            <>
              {pill('Awards & Activities')}
              {awards.map((award) => (
                <View key={award.id} style={s.yearItem}>
                  <Text style={s.yearLabel}>{safeText(award.year)}</Text>
                  <Text style={s.yearText}>{safeText(award.name)}</Text>
                </View>
              ))}
            </>
          )}

          {projects.length > 0 && (
            <>
              {pill('Projects')}
              {projects.map((project) => (
                <View key={project.id} style={s.yearItem}>
                  <Text style={s.yearLabel} />
                  <Text style={s.yearText}>
                    {safeText(project.name)}
                    {project.technologies.length > 0
                      ? ` — ${project.technologies.map((t) => safeText(t)).join(', ')}`
                      : ''}
                  </Text>
                </View>
              ))}
            </>
          )}
        </View>

        {/* ===== RIGHT — profile column ===== */}
        <View style={s.right}>
          {/* Avatar */}
          <View style={s.avatarWrap}>
            {personalInfo.avatar ? (
              <Image style={s.avatar} src={personalInfo.avatar} />
            ) : (
              <View style={s.avatar} />
            )}
          </View>

          {/* Name / title */}
          <Text style={s.name}>{safeText(personalInfo.fullName) || 'YOUR NAME'}</Text>
          <Text style={s.title}>{safeText(personalInfo.title) || ''}</Text>

          {/* Personal info — plain bold header */}
          <Text style={s.plainTitle}>Personal Information</Text>
          {personalInfo.birthdate && (
            <View style={s.contactRow}>
              <View style={s.contactIcon} />
              <Text style={s.contactText}>{safeText(personalInfo.birthdate)}</Text>
            </View>
          )}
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
          {personalInfo.website && (
            <View style={s.contactRow}>
              <View style={s.contactIcon} />
              <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
            </View>
          )}
          {personalInfo.address && (
            <View style={s.contactRow}>
              <View style={s.contactIcon} />
              <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
            </View>
          )}
          {personalInfo.gender && (
            <View style={s.contactRow}>
              <View style={s.contactIcon} />
              <Text style={s.contactText}>{safeText(personalInfo.gender)}</Text>
            </View>
          )}

          {/* Objective */}
          {objective && (
            <>
              <View style={s.rightPillTrack}>
                <View style={s.pillDot} />
                <Text style={s.rightPillTitle}>Objective</Text>
              </View>
              <Text style={s.paragraphJustify}>{safeText(objective)}</Text>
            </>
          )}

          {summary && (
            <>
              <View style={s.rightPillTrack}>
                <View style={s.pillDot} />
                <Text style={s.rightPillTitle}>Summary</Text>
              </View>
              <Text style={s.paragraphJustify}>{safeText(summary)}</Text>
            </>
          )}

          {/* Skills — text style (bold title + short description) */}
          {skills.length > 0 && (
            <>
              <View style={s.rightPillTrack}>
                <View style={s.pillDot} />
                <Text style={s.rightPillTitle}>Skills</Text>
              </View>
              {skills.map((skill) => (
                <View key={skill.id} style={{ marginBottom: 8 }}>
                  <Text style={{ fontSize: 9.5, fontWeight: 'bold', color: cTitle, marginBottom: 1 }}>
                    {safeText(skill.name)}
                  </Text>
                  {skill.category && (
                    <Text style={s.paragraph}>{safeText(skill.category)}</Text>
                  )}
                </View>
              ))}
            </>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <>
              <View style={s.rightPillTrack}>
                <View style={s.pillDot} />
                <Text style={s.rightPillTitle}>Languages</Text>
              </View>
              {languages.map((lang) => (
                <View key={lang.id} style={s.yearItem}>
                  <Text style={s.yearText}>
                    {safeText(lang.name)}
                    {lang.level ? ` — ${safeText(lang.level)}` : ''}
                  </Text>
                </View>
              ))}
            </>
          )}

          {/* Hobbies */}
          {hobbies.length > 0 && (
            <>
              <View style={s.rightPillTrack}>
                <View style={s.pillDot} />
                <Text style={s.rightPillTitle}>Hobbies</Text>
              </View>
              <Text style={s.paragraph}>{hobbies.map((h) => safeText(h.name)).join(' • ')}</Text>
            </>
          )}
        </View>
      </Page>
    </Document>
  );
};

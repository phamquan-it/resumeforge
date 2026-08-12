// src/components/pdf/templates/classic.tsx
// Template Classic — phong cách editorial 2 cột, chữ hoa, đường kẻ dọc nhấn + chấm tròn rỗng.
// Header rộng toàn trang (tên 2 dòng + avatar tròn), cột trái 1/3 (Contact/Skills/Education),
// cột phải 2/3 (Profile/Experience) với timeline chấm rỗng theo đường kẻ dọc.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== CLASSIC (EDITORIAL 2-COLUMN) TEMPLATE ====================
const getClassicStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { accent: theme.accent, heading: theme.primary }
    : { accent: '#111111', heading: '#111111' };
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#2b2b2b',
      padding: 36,
    },

    // ===== HEADER (full width) =====
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      borderBottomWidth: 2,
      borderBottomColor: c.heading,
      borderBottomStyle: 'solid',
      paddingBottom: 16,
      marginBottom: 20,
    },
    headerLeft: {
      flex: 1,
      paddingRight: 20,
    },
    headerAccentBar: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: 5,
      height: 44,
      backgroundColor: c.accent,
      marginBottom: 8,
    },
    headerNameLine1: {
      fontSize: 30,
      fontWeight: 'bold',
      color: c.heading,
      letterSpacing: 2,
      lineHeight: 1,
      marginTop: 6,
    },
    headerNameLine2: {
      fontSize: 38,
      fontWeight: 'bold',
      color: c.heading,
      letterSpacing: 8,
      lineHeight: 1.05,
      marginTop: 2,
    },
    headerTitle: {
      fontSize: 13,
      fontWeight: 'bold',
      color: c.accent,
      letterSpacing: 3,
      marginTop: 8,
    },
    avatar: {
      width: 92,
      height: 92,
      borderRadius: 46,
      borderWidth: 4,
      borderColor: '#ffffff',
      borderStyle: 'solid',
      backgroundColor: '#e5e7eb',
    },

    // ===== BODY (2 columns) =====
    body: {
      flexDirection: 'row',
    },
    left: {
      width: '32%',
      paddingRight: 18,
      borderRightWidth: 1,
      borderRightColor: '#e5e7eb',
      borderRightStyle: 'solid',
    },
    right: {
      flex: 1,
      paddingLeft: 22,
      borderLeftWidth: 1,
      borderLeftColor: '#e5e7eb',
      borderLeftStyle: 'solid',
      marginLeft: -1,
    },

    // ----- Section header (uppercase bold + underline) -----
    sectionHeaderWrap: {
      marginBottom: 10,
    },
    sectionHeader: {
      fontSize: 13,
      fontWeight: 'bold',
      color: c.heading,
      letterSpacing: 2,
      textTransform: 'uppercase',
      marginBottom: 6,
    },
    sectionHeaderLine: {
      width: 34,
      height: 2,
      backgroundColor: c.accent,
    },

    // ----- Left column: contact -----
    contactRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    contactDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: c.accent,
      borderStyle: 'solid',
      marginRight: 8,
      backgroundColor: '#ffffff',
    },
    contactText: {
      fontSize: 8,
      color: '#444444',
      flex: 1,
    },

    // ----- Left column: skills -----
    skillSub: {
      fontSize: 9,
      fontWeight: 'bold',
      color: '#555555',
      letterSpacing: 1,
      textTransform: 'uppercase',
      marginTop: 8,
      marginBottom: 5,
    },
    skillRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
    },
    skillCircle: {
      width: 5,
      height: 5,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: c.accent,
      borderStyle: 'solid',
      marginRight: 7,
      backgroundColor: '#ffffff',
    },
    skillName: {
      fontSize: 8,
      color: '#444444',
    },

    // ----- Left column: education (timeline) -----
    eduEntry: {
      flexDirection: 'row',
      marginBottom: 12,
      position: 'relative',
    },
    eduRail: {
      width: 1,
      backgroundColor: '#d1d5db',
      marginRight: 10,
      position: 'relative',
    },
    eduDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: c.accent,
      borderStyle: 'solid',
      backgroundColor: '#ffffff',
      marginTop: 2,
      marginRight: 8,
    },
    eduDegree: {
      fontSize: 9,
      fontWeight: 'bold',
      color: c.heading,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
    },
    eduSchool: {
      fontSize: 8,
      fontWeight: 'bold',
      color: '#666666',
      textTransform: 'uppercase',
      marginTop: 1,
    },
    eduMajor: {
      fontSize: 8,
      color: '#555555',
      marginTop: 1,
    },
    eduYears: {
      fontSize: 8,
      color: '#888888',
      marginTop: 1,
    },

    // ----- Right column: profile paragraph -----
    paragraph: {
      fontSize: 9,
      color: '#444444',
      lineHeight: 1.6,
      textAlign: 'justify',
      marginBottom: 4,
    },

    // ----- Right column: experience (timeline) -----
    expEntry: {
      flexDirection: 'row',
      marginBottom: 14,
    },
    expDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: c.accent,
      borderStyle: 'solid',
      backgroundColor: '#ffffff',
      marginRight: 10,
      marginTop: 2,
    },
    expContent: {
      flex: 1,
    },
    expHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    expTitle: {
      fontSize: 10,
      fontWeight: 'bold',
      color: c.heading,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      flex: 1,
      paddingRight: 8,
    },
    expDate: {
      fontSize: 8,
      fontWeight: 'bold',
      color: c.accent,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
    },
    expCompany: {
      fontSize: 9,
      color: '#555555',
      textTransform: 'uppercase',
      marginTop: 1,
      marginBottom: 4,
    },
    expDesc: {
      fontSize: 9,
      color: '#444444',
      lineHeight: 1.55,
      textAlign: 'justify',
      marginBottom: 4,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 3,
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
      fontSize: 9,
      color: '#444444',
      lineHeight: 1.5,
      textAlign: 'justify',
    },
  });
};

export function renderClassicLayout(data: CVData, theme?: CVThemeColors | null) {
  const s = getClassicStyles(theme);
  const { personalInfo, summary, objective, education, experience, skills } = data;
  const certifications = data.certifications || [];
  const languages = data.languages || [];
  const awards = data.awards || [];
  const hobbies = data.hobbies || [];

  const toLines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Tách tên thành 2 dòng: dòng đầu "SMITH", dòng dưới "WILLIAMS" (2 từ cuối).
  const nameParts = (personalInfo.fullName || 'YOUR NAME').trim().split(/\s+/);
  const lastName = nameParts.slice(-1).join(' ');
  const firstName = nameParts.slice(0, -1).join(' ');

  const renderSkillBars = (skills: Skill[]) =>
    skills.map((skill) => (
      <View key={skill.id} style={s.skillRow}>
        <View style={s.skillCircle} />
        <Text style={s.skillName}>{safeText(skill.name)}</Text>
      </View>
    ));

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== HEADER ===== */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <View style={s.headerAccentBar} />
            <Text style={s.headerNameLine1}>{firstName.toUpperCase() || 'YOUR'}</Text>
            <Text style={s.headerNameLine2}>{lastName.toUpperCase()}</Text>
            <Text style={s.headerTitle}>{safeText(personalInfo.title || 'LEAD UX DESIGNER').toUpperCase()}</Text>
          </View>
          {personalInfo.avatar ? (
            <Image style={s.avatar} src={personalInfo.avatar} />
          ) : (
            <View style={s.avatar} />
          )}
        </View>

        {/* ===== BODY ===== */}
        <View style={s.body}>
          {/* LEFT COLUMN */}
          <View style={s.left}>
            {/* CONTACT */}
            <View style={s.sectionHeaderWrap}>
              <Text style={s.sectionHeader}>Contact</Text>
              <View style={s.sectionHeaderLine} />
            </View>
            {personalInfo.address && (
              <View style={s.contactRow}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
            {personalInfo.phone && (
              <View style={s.contactRow}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactRow}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {(personalInfo.website || personalInfo.github || personalInfo.linkedin) && (
              <View style={s.contactRow}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>
                  {safeText(personalInfo.website || personalInfo.github || personalInfo.linkedin)}
                </Text>
              </View>
            )}

            {/* SKILLS */}
            {skills.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Skills</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                <Text style={s.skillSub}>Professional</Text>
                {renderSkillBars(skills)}
              </View>
            )}

            {/* LANGUAGES */}
            {languages.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Languages</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {languages.map((lang) => (
                  <Text key={lang.id} style={{ fontSize: 8, color: '#444', marginBottom: 3 }}>
                    {safeText(lang.name)}{lang.level ? ` — ${safeText(lang.level)}` : ''}
                  </Text>
                ))}
              </View>
            )}

            {/* EDUCATION */}
            {education.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Education</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {education.map((edu) => (
                  <View key={edu.id} style={s.eduEntry}>
                    <View style={s.eduDot} />
                    <View style={{ flex: 1 }}>
                      <Text style={s.eduDegree}>{safeText(edu.degree || edu.field).toUpperCase()}</Text>
                      <Text style={s.eduSchool}>{safeText(edu.institution).toUpperCase()}</Text>
                      {edu.field && <Text style={s.eduMajor}>{safeText(edu.field)}</Text>}
                      {(edu.startDate || edu.endDate) && (
                        <Text style={s.eduYears}>
                          {edu.startDate ? formatDate(edu.startDate) : ''} - {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                        </Text>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* AWARDS */}
            {awards.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Awards</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {awards.map((award) => (
                  <View key={award.id} style={s.contactRow}>
                    <View style={s.contactDot} />
                    <Text style={s.contactText}>
                      <Text style={{ fontWeight: 'bold', color: '#2b2b2b' }}>{safeText(award.name)}</Text>
                      {award.organizer ? ` — ${safeText(award.organizer)}` : ''}
                      {award.year ? ` · ${safeText(award.year)}` : ''}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* HOBBIES */}
            {hobbies.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Hobbies</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {hobbies.map((hobby) => (
                  <Text key={hobby.id} style={{ fontSize: 8, color: '#444', marginBottom: 3 }}>
                    {hobby.icon ? `${safeText(hobby.icon)} ` : ''}{safeText(hobby.name)}
                  </Text>
                ))}
              </View>
            )}
          </View>

          {/* RIGHT COLUMN */}
          <View style={s.right}>
            {/* PROFILE */}
            {(summary || objective) && (
              <View>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Profile</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {objective && <Text style={s.paragraph}>{safeText(objective)}</Text>}
                {summary && <Text style={s.paragraph}>{safeText(summary)}</Text>}
              </View>
            )}

            {/* EXPERIENCE */}
            {experience.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Experience</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {experience.map((exp) => (
                  <View key={exp.id} style={s.expEntry}>
                    <View style={s.expDot} />
                    <View style={s.expContent}>
                      <View style={s.expHeader}>
                        <Text style={s.expTitle}>{safeText(exp.position).toUpperCase()}</Text>
                        {(exp.startDate || exp.endDate) && (
                          <Text style={s.expDate}>
                            {exp.startDate ? formatDate(exp.startDate).toUpperCase() : ''} - {exp.endDate ? formatDate(exp.endDate).toUpperCase() : 'PRESENT'}
                          </Text>
                        )}
                      </View>
                      {exp.company && <Text style={s.expCompany}>{safeText(exp.company).toUpperCase()}</Text>}
                      {exp.description &&
                        (toLines(exp.description).length > 1 ? (
                          toLines(exp.description).map((line, i) => (
                            <View key={i} style={s.bulletRow}>
                              <View style={s.bulletMark} />
                              <Text style={s.bulletText}>{safeText(line)}</Text>
                            </View>
                          ))
                        ) : (
                          <Text style={s.expDesc}>{safeText(exp.description)}</Text>
                        ))}
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* CERTIFICATIONS */}
            {certifications.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Certifications</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {certifications.map((cert) => (
                  <View key={cert.id} style={s.bulletRow}>
                    <View style={s.bulletMark} />
                    <Text style={s.bulletText}>
                      {safeText(cert.name)}{cert.issuer ? ` — ${safeText(cert.issuer)}` : ''}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* PROJECTS */}
            {data.projects.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <View style={s.sectionHeaderWrap}>
                  <Text style={s.sectionHeader}>Projects</Text>
                  <View style={s.sectionHeaderLine} />
                </View>
                {data.projects.map((proj) => (
                  <View key={proj.id} style={s.bulletRow}>
                    <View style={s.bulletMark} />
                    <Text style={s.bulletText}>
                      <Text style={{ fontWeight: 'bold', color: '#2b2b2b' }}>{safeText(proj.name)}</Text>
                      {proj.description ? `: ${safeText(proj.description)}` : ''}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default renderClassicLayout;

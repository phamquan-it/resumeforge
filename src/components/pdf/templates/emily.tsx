// src/components/pdf/templates/emily.tsx
// Template Emily — phong cách doanh nghiệp: header navy rộng + vàng đồng (gold) nhấn,
// serif cho tiêu đề, 2 cột (trái 1/3 info tĩnh, phải 2/3 kinh nghiệm/học vấn),
// đường kẻ xám phân mục + thanh đo kỹ năng/ngôn ngữ.
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== EMILY (NAVY HEADER + GOLD, SERIF, 2-COL) TEMPLATE ====================
const getEmilyStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { navy: theme.primary, gold: theme.accent }
    : { navy: '#1b2a4a', gold: '#c9a227' };
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#2b2b2b',
    },

    // ===== NAVY HEADER (full width, ~1/5 page height) =====
    header: {
      backgroundColor: c.navy,
      // A4 cao ~842pt → 1/5 ≈ 168pt. Cột; cụm chữ căn giữa theo cả 2 chiều.
      minHeight: 168,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 26,
      paddingHorizontal: 40,
    },
    // View bọc tên + chức danh, căn giữa đáng tin cậy.
    headerCluster: {
      alignItems: 'center',
    },
    // Tên: font Serif (Times), chữ hoa, gold, giãn rộng, canh giữa.
    headerName: {
      fontFamily: 'Times-Bold',
      fontSize: 34,
      fontWeight: 'bold',
      color: c.gold,
      letterSpacing: 7,
      textTransform: 'uppercase',
      textAlign: 'center',
      marginBottom: 8,
    },
    // Chức danh: font Sans-serif (Helvetica), trắng, giãn rộng, canh giữa.
    headerTitle: {
      fontFamily: 'Helvetica',
      fontSize: 13,
      color: '#ffffff',
      letterSpacing: 4,
      textTransform: 'uppercase',
      textAlign: 'center',
    },

    // ===== BODY (2 columns) =====
    body: {
      flexDirection: 'row',
      padding: 24,
    },
    left: {
      // Cột trái rộng hơn để khối contact có đủ chỗ, hạn chế chữ xuống dòng không mong muốn.
      width: '36%',
      paddingRight: 12,
    },
    right: {
      flex: 1,
      paddingLeft: 20,
      borderLeftWidth: 1,
      borderLeftColor: '#d1d5db',
      borderLeftStyle: 'solid',
    },

    // ----- Section header: uppercase + grey line behind -----
    sectionHeader: {
      fontSize: 13,
      fontWeight: 'bold',
      color: '#000000',
      letterSpacing: 2,
      textTransform: 'uppercase',
      marginBottom: 2,
      paddingBottom: 4,
      borderBottomWidth: 1,
      borderBottomColor: '#d1d5db',
      borderBottomStyle: 'solid',
    },

    // ----- Left: avatar + contact -----
    avatarWrap: {
      alignItems: 'flex-start',
      marginBottom: 14,
    },
    // View bọc ảnh, tự căn giữa theo khối (ảnh vẫn nằm giữa, contact để lệch trái).
    // margin vẫn do avatarOuter đảm nhiệm để tránh khoảng cách đúp.
    avatarCenter: {
      width: '100%',
      alignItems: 'center',
    },
    avatar: {
      width: 88,
      height: 88,
      borderRadius: 44,
      borderWidth: 4,
      borderColor: '#ffffff',
      borderStyle: 'solid',
      backgroundColor: '#e5e7eb',
      // viền navy ngoài viền trắng mỏng
    },
    avatarOuter: {
      width: 96,
      height: 96,
      borderRadius: 48,
      borderWidth: 2,
      borderColor: c.navy,
      borderStyle: 'solid',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 14,
    },
    contactRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      width: '150px'
    },
    contactIconDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: c.gold,
      marginRight: 8,
    },
    contactText: {
      fontSize: 8,
      color: '#444444',
      flex: 1,
    },

    // ----- Left: text paragraph -----
    paragraph: {
      fontSize: 8,
      color: '#444444',
      lineHeight: 1.5,
      marginTop: 8,
      textAlign: 'left',
    },

    // ----- Left: links -----
    linkItem: {
      fontSize: 8,
      color: '#888888',
      marginBottom: 4,
    },
    linkName: {
      color: '#2b2b2b',
      fontWeight: 'bold',
    },

    // ----- Progress bar (languages / skills) -----
    barRow: {
      marginBottom: 6,
    },
    barLabel: {
      fontSize: 8,
      color: '#2b2b2b',
      marginBottom: 2,
    },
    barTrack: {
      height: 5,
      backgroundColor: '#e5e7eb',
      borderRadius: 2,
      overflow: 'hidden',
    },
    barFill: {
      height: 5,
      backgroundColor: c.gold,
      borderRadius: 2,
    },

    // ----- Left: hobbies -----
    hobbiesText: {
      fontSize: 8,
      color: '#444444',
      marginTop: 8,
      lineHeight: 1.5,
    },

    // ----- Right: experience -----
    expItem: {
      marginBottom: 14,
    },
    expTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      color: '#000000',
      textTransform: 'uppercase',
    },
    expSubHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 3,
    },
    expCompany: {
      fontSize: 9,
      fontWeight: 'bold',
      color: '#555555',
    },
    expDate: {
      fontSize: 8,
      color: '#777777',
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 2,
      marginTop: 1,
    },
    bulletMark: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: '#000000',
      marginTop: 4,
      marginRight: 7,
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: '#444444',
      lineHeight: 1.4,
    },

    // ----- Right: education -----
    eduHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 3,
    },
    eduDegree: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#000000',
      textTransform: 'uppercase',
    },
    eduYear: {
      fontSize: 8,
      color: '#777777',
    },
    eduSchool: {
      fontSize: 9,
      color: '#555555',
      marginBottom: 3,
    },

    // ----- Right: skills grid (2 cols) -----
    skillsGrid: {
      flexDirection: 'row',
      gap: 20,
      marginTop: 8,
    },
    skillsCol: {
      flex: 1,
    },
  });
};

// Mức thành thạo mặc định khi skill/level hữu hạn.
function levelToPercent(level?: number): number {
  const l = typeof level === 'number' && level >= 1 && level <= 5 ? level : 3;
  return (l / 5) * 100;
}

export function renderEmilyLayout(data: CVData, theme?: CVThemeColors | null) {
  const s = getEmilyStyles(theme);
  const { personalInfo, summary, objective, education, experience, skills } = data;
  const projects = data.projects || [];
  const certifications = data.certifications || [];
  const languages = data.languages || [];
  const hobbies = data.hobbies || [];
  const awards = data.awards || [];

  const toLines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);

  const renderBar = (label: string, percent: number) => (
    <View style={s.barRow}>
      <Text style={s.barLabel}>{label}</Text>
      <View style={s.barTrack}>
        <View style={[s.barFill, { width: `${Math.max(8, Math.min(100, percent))}%` }]} />
      </View>
    </View>
  );

  // Skills thành lưới 2 cột (phân nửa đầu / nửa sau).
  const skillsHalf = Math.ceil(skills.length / 2);
  const skillsColA = skills.slice(0, skillsHalf);
  const skillsColB = skills.slice(skillsHalf);

  const renderExperienceBullets = (exp: { description?: string }) =>
    exp.description &&
    toLines(exp.description).map((line, i) => (
      <View key={i} style={s.bulletRow}>
        <View style={s.bulletMark} />
        <Text style={s.bulletText}>{safeText(line)}</Text>
      </View>
    ));

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== NAVY HEADER ===== */}
        <View style={s.header}>
          <View style={s.headerCluster}>
            <Text style={s.headerName}>{safeText(personalInfo.fullName || 'YOUR NAME').toUpperCase()}</Text>
            <Text style={s.headerTitle}>{safeText(personalInfo.title || 'ART DIRECTOR').toUpperCase()}</Text>
          </View>
        </View>

        <View style={s.body}>
          {/* ===== LEFT COLUMN ===== */}
          <View style={s.left}>
            {/* Avatar + Contact */}
            <View style={s.avatarWrap}>
              <View style={s.avatarCenter}>
                {personalInfo.avatar ? (
                  <View style={s.avatarOuter}>
                    <Image style={s.avatar} src={personalInfo.avatar} />
                  </View>
                ) : (
                  <View style={s.avatarOuter}>
                    <View style={s.avatar} />
                  </View>
                )}
              </View>
              {personalInfo.address && (
                <View style={s.contactRow}>
                  <View style={s.contactIconDot} />
                  <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
                </View>
              )}
              {personalInfo.phone && (
                <View style={s.contactRow}>
                  <View style={s.contactIconDot} />
                  <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
                </View>
              )}
              {personalInfo.email && (
                <View style={s.contactRow}>
                  <View style={s.contactIconDot} />
                  <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
                </View>
              )}
            </View>

            {/* About Me */}
            {(summary || objective) && (
              <View style={{ marginBottom: 18 }}>
                <Text style={s.sectionHeader}>About Me</Text>
                <Text style={s.paragraph}>{safeText(summary || objective)}</Text>
              </View>
            )}

            {/* Links */}
            {(personalInfo.linkedin || personalInfo.github || personalInfo.website) && (
              <View style={{ marginBottom: 18 }}>
                <Text style={s.sectionHeader}>Links</Text>
                {personalInfo.linkedin && (
                  <Text style={[s.linkItem, { marginTop: 8 }]}>
                    <Text style={s.linkName}>LinkedIn</Text> — {safeText(personalInfo.linkedin)}
                  </Text>
                )}
                {personalInfo.github && (
                  <Text style={s.linkItem}>
                    <Text style={s.linkName}>GitHub</Text> — {safeText(personalInfo.github)}
                  </Text>
                )}
                {personalInfo.website && (
                  <Text style={s.linkItem}>
                    <Text style={s.linkName}>Website</Text> — {safeText(personalInfo.website)}
                  </Text>
                )}
              </View>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <View style={{ marginBottom: 18 }}>
                <Text style={s.sectionHeader}>Languages</Text>
                <View style={{ marginTop: 8 }}>
                  {languages.map((lang) => renderBar(safeText(lang.name), 80))}
                </View>
              </View>
            )}

            {/* Hobbies */}
            {hobbies.length > 0 && (
              <View style={{ marginBottom: 18 }}>
                <Text style={s.sectionHeader}>Hobbies</Text>
                <Text style={s.hobbiesText}>
                  {hobbies.map((h) => safeText(h.name)).join(', ')}
                </Text>
              </View>
            )}

            {/* Publications (dùng awards làm nguồn) */}
            {awards.length > 0 && (
              <View style={{ marginBottom: 18 }}>
                <Text style={s.sectionHeader}>Publications</Text>
                <View style={{ marginTop: 8 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#000', textTransform: 'uppercase' }}>
                    {safeText(awards[0].name)}
                  </Text>
                  {awards[0].organizer && (
                    <Text style={{ fontSize: 8, color: '#777777', marginTop: 1 }}>
                      {safeText(awards[0].organizer)}
                    </Text>
                  )}
                </View>
              </View>
            )}
          </View>

          {/* ===== RIGHT COLUMN ===== */}
          <View style={s.right}>
            {/* Work Experience */}
            {experience.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={s.sectionHeader}>Work Experience</Text>
                {experience.map((exp) => (
                  <View key={exp.id} style={s.expItem}>
                    <Text style={[s.expTitle, { marginTop: 8 }]}>{safeText(exp.position).toUpperCase()}</Text>
                    <View style={s.expSubHeader}>
                      <Text style={s.expCompany}>{safeText(exp.company)}</Text>
                      <Text style={s.expDate}>
                        {exp.startDate ? formatDate(exp.startDate) : ''}
                        {exp.startDate && exp.endDate ? ' - ' : ''}
                        {exp.endDate ? formatDate(exp.endDate) : exp.startDate ? 'Present' : ''}
                      </Text>
                    </View>
                    {renderExperienceBullets(exp)}
                  </View>
                ))}
              </View>
            )}

            {/* Education */}
            {education.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={s.sectionHeader}>Education</Text>
                {education.map((edu) => (
                  <View key={edu.id} style={{ marginTop: 8 }}>
                    <View style={s.eduHeader}>
                      <Text style={s.eduDegree}>{safeText(edu.degree || edu.field).toUpperCase()}</Text>
                      {edu.endDate && <Text style={s.eduYear}>{formatDate(edu.endDate)}</Text>}
                    </View>
                    <Text style={s.eduSchool}>
                      {safeText(edu.institution)}
                      {edu.field ? `, ${safeText(edu.field)}` : ''}
                    </Text>
                    {edu.description &&
                      toLines(edu.description).map((line, i) => (
                        <View key={i} style={s.bulletRow}>
                          <View style={s.bulletMark} />
                          <Text style={s.bulletText}>{safeText(line)}</Text>
                        </View>
                      ))}
                  </View>
                ))}
              </View>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={s.sectionHeader}>Projects</Text>
                {projects.map((proj) => (
                  <View key={proj.id} style={s.expItem}>
                    <Text style={[s.expTitle, { marginTop: 8 }]}>{safeText(proj.name).toUpperCase()}</Text>
                    {proj.description && (
                      <Text style={s.paragraph}>{safeText(proj.description)}</Text>
                    )}
                    {proj.technologies && proj.technologies.length > 0 && (
                      <Text style={{ fontSize: 8, color: '#777777', marginTop: 2, fontStyle: 'italic' }}>
                        Tech: {proj.technologies.map((t) => safeText(t)).join(', ')}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={s.sectionHeader}>Certifications</Text>
                {certifications.map((cert) => (
                  <View key={cert.id} style={{ marginTop: 8 }}>
                    <View style={s.eduHeader}>
                      <Text style={s.eduDegree}>{safeText(cert.name).toUpperCase()}</Text>
                      {cert.date && <Text style={s.eduYear}>{cert.date.split('-')[0]}</Text>}
                    </View>
                    {cert.issuer && (
                      <Text style={s.eduSchool}>{safeText(cert.issuer)}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {/* Skills (2-col grid) */}
            {skills.length > 0 && (
              <View>
                <Text style={s.sectionHeader}>Skills</Text>
                <View style={s.skillsGrid}>
                  <View style={s.skillsCol}>
                    {skillsColA.map((skill: Skill) => renderBar(safeText(skill.name), levelToPercent(skill.level)))}
                  </View>
                  <View style={s.skillsCol}>
                    {skillsColB.map((skill: Skill) => renderBar(safeText(skill.name), levelToPercent(skill.level)))}
                  </View>
                </View>
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default renderEmilyLayout;

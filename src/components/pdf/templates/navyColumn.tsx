// src/components/pdf/templates/navyColumn.tsx
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== NAVY COLUMN TEMPLATE ====================
// Template 2 cột: Cột trái (2/3) nền trắng, Cột phải (1/3) nền xanh navy.
// Phong cách chuyên nghiệp, hiện đại, đường kẻ ngang phân khối, thanh tiến độ ô vuông cho Skills.

const getNavyColumnStyles = (theme?: CVThemeColors | null) => {
  const primary = theme?.primary || '#1b2a4a'; // Xanh navy đậm
  const accent = theme?.accent || '#c9a227';   // Màu nhấn vàng đồng hoặc xanh nhạt

  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
    },

    // ===== CỘT TRÁI (2/3) — Nền trắng =====
    leftColumn: {
      width: '64%',
      backgroundColor: '#ffffff',
      paddingTop: 28,
      paddingBottom: 28,
      paddingLeft: 28,
      paddingRight: 20,
    },

    // Header tên & chức danh
    nameContainer: {
      marginBottom: 18,
      paddingBottom: 12,
      borderBottomWidth: 1.5,
      borderBottomColor: '#1a1a1a',
      borderBottomStyle: 'solid',
    },
    fullName: {
      fontSize: 22,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      marginBottom: 4,
    },
    jobTitle: {
      fontSize: 11,
      color: '#4b5563',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },

    // Block phân cách
    sectionBlock: {
      marginBottom: 16,
    },
    leftSectionHeader: {
      fontSize: 11,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#000000',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 8,
      paddingBottom: 3,
      borderBottomWidth: 1,
      borderBottomColor: '#000000',
      borderBottomStyle: 'solid',
    },
    paragraphText: {
      fontSize: 9,
      color: '#333333',
      lineHeight: 1.45,
      textAlign: 'justify',
    },

    // Kinh nghiệm làm việc & Học vấn
    itemEntry: {
      marginBottom: 12,
    },
    itemPosition: {
      fontSize: 10,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#111111',
      textTransform: 'uppercase',
      marginBottom: 2,
    },
    itemSubRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    itemCompany: {
      fontSize: 8.5,
      color: '#4b5563',
    },
    itemSeparator: {
      fontSize: 8.5,
      color: '#9ca3af',
      marginHorizontal: 4,
    },
    itemPeriod: {
      fontSize: 8.5,
      color: '#4b5563',
    },

    // Bullet points
    bulletList: {
      marginTop: 3,
    },
    bulletRow: {
      flexDirection: 'row',
      marginBottom: 3,
      paddingLeft: 2,
    },
    bulletDot: {
      width: 10,
      fontSize: 9,
      color: primary,
    },
    bulletText: {
      flex: 1,
      fontSize: 8.5,
      color: '#374151',
      lineHeight: 1.35,
    },

    // ===== CỘT PHẢI (1/3) — Nền xanh navy =====
    rightColumn: {
      width: '36%',
      backgroundColor: primary,
      paddingTop: 24,
      paddingBottom: 24,
      paddingHorizontal: 16,
      color: '#ffffff',
      position: 'relative',
    },

    // Đốm họa tiết điểm nhấn tán lá góc trên bên phải
    leafAccentContainer: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 55,
      height: 55,
      overflow: 'hidden',
    },
    leafShape1: {
      position: 'absolute',
      top: -10,
      right: -10,
      width: 45,
      height: 45,
      borderRadius: 22.5,
      backgroundColor: accent,
      opacity: 0.35,
    },
    leafShape2: {
      position: 'absolute',
      top: 5,
      right: 15,
      width: 25,
      height: 25,
      borderRadius: 12.5,
      backgroundColor: '#ffffff',
      opacity: 0.15,
    },

    rightSectionHeader: {
      fontSize: 10.5,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#ffffff',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 8,
      paddingBottom: 3,
      borderBottomWidth: 1,
      borderBottomColor: '#ffffff',
      borderBottomStyle: 'solid',
    },

    // Contact Items
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    contactDot: {
      width: 5,
      height: 5,
      borderRadius: 2.5,
      backgroundColor: '#ffffff',
      marginRight: 6,
    },
    contactText: {
      fontSize: 8.5,
      color: '#f3f4f6',
      flex: 1,
    },

    // Skills với Progress Bar dạng Ô Vuông
    skillItem: {
      marginBottom: 7,
    },
    skillNameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 2.5,
    },
    skillName: {
      fontSize: 8.5,
      color: '#ffffff',
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
    },
    skillBoxesRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    skillBoxFilled: {
      width: 7,
      height: 7,
      backgroundColor: '#ffffff',
      marginRight: 3,
      borderRadius: 1,
    },
    skillBoxEmpty: {
      width: 7,
      height: 7,
      backgroundColor: 'rgba(255, 255, 255, 0.25)',
      borderWidth: 0.5,
      borderColor: 'rgba(255, 255, 255, 0.5)',
      marginRight: 3,
      borderRadius: 1,
    },

    // Certificates / Awards / Languages
    certItem: {
      marginBottom: 8,
    },
    certTitle: {
      fontSize: 8.5,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#ffffff',
      textTransform: 'uppercase',
    },
    certDate: {
      fontSize: 8,
      color: '#d1d5db',
      fontStyle: 'italic',
      marginBottom: 1,
    },
    certDesc: {
      fontSize: 8,
      color: '#e5e7eb',
      lineHeight: 1.3,
    },

    // Footer page number
    pageNumber: {
      position: 'absolute',
      bottom: 12,
      right: 16,
      fontSize: 7.5,
      color: 'rgba(255, 255, 255, 0.6)',
    },
  });
};

// Helper vẽ thanh tiến độ kỹ năng 5 ô vuông
function renderSkillProgressBoxes(level?: number, s?: ReturnType<typeof getNavyColumnStyles>) {
  // Quy đổi level thành số ô sáng từ 1 đến 5 (mặc định 4 nếu không nhập)
  let filledCount = 4;
  if (typeof level === 'number' && !isNaN(level)) {
    if (level > 5) {
      filledCount = Math.min(5, Math.max(1, Math.round(level / 20)));
    } else {
      filledCount = Math.min(5, Math.max(1, Math.round(level)));
    }
  }

  const boxes = [];
  for (let i = 0; i < 5; i++) {
    const isFilled = i < filledCount;
    boxes.push(
      <View key={i} style={isFilled ? s?.skillBoxFilled : s?.skillBoxEmpty} />
    );
  }
  return <View style={s?.skillBoxesRow}>{boxes}</View>;
}

export function renderNavyColumn(data: CVData, theme?: CVThemeColors | null) {
  const s = getNavyColumnStyles(theme);
  const {
    personalInfo,
    summary,
    objective,
    education,
    experience,
    skills,
    projects,
    certifications,
    awards,
    languages,
    hobbies,
  } = data;

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ================= CỘT TRÁI (NỀN TRẮNG - NỘI DUNG CHÍNH) ================= */}
        <View style={s.leftColumn}>
          {/* Header Họ tên & Chức danh */}
          <View style={s.nameContainer}>
            <Text style={s.fullName}>{safeText(personalInfo.fullName)}</Text>
            {personalInfo.title && (
              <Text style={s.jobTitle}>{safeText(personalInfo.title)}</Text>
            )}
          </View>

          {/* ABOUT ME / SUMMARY */}
          {(summary || objective) && (
            <View style={s.sectionBlock}>
              <Text style={s.leftSectionHeader}>ABOUT ME</Text>
              <Text style={s.paragraphText}>
                {safeText(summary || objective)}
              </Text>
            </View>
          )}

          {/* WORK EXPERIENCES */}
          {experience && experience.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.leftSectionHeader}>WORK EXPERIENCES</Text>
              {experience.map((exp) => (
                <View key={exp.id} style={s.itemEntry}>
                  <Text style={s.itemPosition}>{safeText(exp.position)}</Text>
                  <View style={s.itemSubRow}>
                    <Text style={s.itemCompany}>{safeText(exp.company)}</Text>
                    <Text style={s.itemSeparator}>|</Text>
                    <Text style={s.itemPeriod}>
                      {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                    </Text>
                  </View>

                  {/* Bullet points công việc */}
                  {exp.achievements && exp.achievements.length > 0 ? (
                    <View style={s.bulletList}>
                      {exp.achievements.map((item, idx) => (
                        <View key={idx} style={s.bulletRow}>
                          <Text style={s.bulletDot}>•</Text>
                          <Text style={s.bulletText}>{safeText(item)}</Text>
                        </View>
                      ))}
                    </View>
                  ) : exp.description ? (
                    <Text style={s.paragraphText}>{safeText(exp.description)}</Text>
                  ) : null}
                </View>
              ))}
            </View>
          )}

          {/* EDUCATION */}
          {education && education.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.leftSectionHeader}>EDUCATION</Text>
              {education.map((edu) => (
                <View key={edu.id} style={s.itemEntry}>
                  <Text style={s.itemPosition}>{safeText(edu.degree)} {edu.field ? `- ${safeText(edu.field)}` : ''}</Text>
                  <View style={s.itemSubRow}>
                    <Text style={s.itemCompany}>{safeText(edu.institution)}</Text>
                    <Text style={s.itemSeparator}>|</Text>
                    <Text style={s.itemPeriod}>
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </Text>
                  </View>
                  {edu.description && (
                    <Text style={s.paragraphText}>{safeText(edu.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* PROJECTS (Nếu có) */}
          {projects && projects.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.leftSectionHeader}>PROJECTS</Text>
              {projects.map((proj) => (
                <View key={proj.id} style={s.itemEntry}>
                  <Text style={s.itemPosition}>{safeText(proj.name)}</Text>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <View style={s.itemSubRow}>
                      <Text style={s.itemCompany}>Tech: {proj.technologies.join(', ')}</Text>
                    </View>
                  )}
                  {proj.description && (
                    <Text style={s.paragraphText}>{safeText(proj.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ================= CỘT PHẢI (NỀN XANH NAVY - BỔ TRỢ) ================= */}
        <View style={s.rightColumn}>
          {/* Đốm trang trí góc trên bên phải */}
          <View style={s.leafAccentContainer}>
            <View style={s.leafShape1} />
            <View style={s.leafShape2} />
          </View>

          {/* CONTACT */}
          <View style={s.sectionBlock}>
            <Text style={s.rightSectionHeader}>CONTACT</Text>
            {personalInfo.phone && (
              <View style={s.contactItem}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactItem}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {personalInfo.website && (
              <View style={s.contactItem}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
              </View>
            )}
            {personalInfo.linkedin && (
              <View style={s.contactItem}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
              </View>
            )}
            {personalInfo.address && (
              <View style={s.contactItem}>
                <View style={s.contactDot} />
                <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
          </View>

          {/* SKILLS */}
          {skills && skills.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.rightSectionHeader}>SKILLS</Text>
              {skills.map((skill: Skill) => (
                <View key={skill.id} style={s.skillItem}>
                  <View style={s.skillNameRow}>
                    <Text style={s.skillName}>{safeText(skill.name)}</Text>
                  </View>
                  {renderSkillProgressBoxes(skill.level, s)}
                </View>
              ))}
            </View>
          )}

          {/* LANGUAGES */}
          {languages && languages.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.rightSectionHeader}>LANGUAGES</Text>
              {languages.map((lang) => (
                <View key={lang.id} style={s.certItem}>
                  <Text style={s.certTitle}>{safeText(lang.name)}</Text>
                  <Text style={s.certDesc}>{safeText(lang.level)}</Text>
                </View>
              ))}
            </View>
          )}

          {/* CERTIFICATES */}
          {certifications && certifications.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.rightSectionHeader}>CERTIFICATES</Text>
              {certifications.map((cert) => (
                <View key={cert.id} style={s.certItem}>
                  <Text style={s.certTitle}>{safeText(cert.name)}</Text>
                  {cert.date && (
                    <Text style={s.certDate}>({formatDate(cert.date)})</Text>
                  )}
                  {cert.issuer && (
                    <Text style={s.certDesc}>{safeText(cert.issuer)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* PRIZES AND AWARDS */}
          {awards && awards.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.rightSectionHeader}>PRIZES AND AWARDS</Text>
              {awards.map((award) => (
                <View key={award.id} style={s.certItem}>
                  <Text style={s.certTitle}>{safeText(award.name)}</Text>
                  {award.year && (
                    <Text style={s.certDate}>({safeText(award.year)})</Text>
                  )}
                  {award.description && (
                    <Text style={s.certDesc}>{safeText(award.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* INTERESTS / HOBBIES */}
          {hobbies && hobbies.length > 0 && (
            <View style={s.sectionBlock}>
              <Text style={s.rightSectionHeader}>INTERESTS</Text>
              {hobbies.map((hobby) => (
                <View key={hobby.id} style={s.certItem}>
                  <Text style={s.certTitle}>
                    {hobby.icon ? `${safeText(hobby.icon)} ` : ''}{safeText(hobby.name)}
                  </Text>
                  {hobby.description && (
                    <Text style={s.certDesc}>{safeText(hobby.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Số trang góc dưới cùng bên phải */}
          <Text
            style={s.pageNumber}
            render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`}
          />
        </View>
      </Page>
    </Document>
  );
}

export default renderNavyColumn;

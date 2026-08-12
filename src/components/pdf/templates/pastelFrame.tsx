// src/components/pdf/templates/pastelFrame.tsx
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== PASTEL FRAME TEMPLATE ====================
// Template 2 cột bất đối xứng: Cột trái hẹp (tiêu đề gạch chân kép, skill dạng chữ không thanh),
// Cột phải rộng nằm trong khung bo tròn viền vàng cam pastel nhạt, avatar hình tròn nhỏ góc trên phải header.

const getPastelFrameStyles = (theme?: CVThemeColors | null) => {
  const primary = theme?.primary || '#1e293b'; // Màu chữ & tiêu đề chính (Slate dark)
  const accent = theme?.accent || '#f59e0b';   // Màu viền khung pastel vàng cam & gạch chân

  return StyleSheet.create({
    page: {
      flexDirection: 'row',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#fdfbf7', // Nền pastel be nhạt ấm áp
      color: '#334155',
      padding: 20,
    },

    // ===== CỘT TRÁI (HẸP ~33%) — Nền trắng =====
    leftColumn: {
      width: '33%',
      backgroundColor: '#ffffff',
      borderRadius: 6,
      padding: 16,
      marginRight: 14,
    },

    // Tiêu đề section cột trái: Tiêu đề in hoa, đậm + gạch chân kép (double underline)
    leftSectionHeaderContainer: {
      marginBottom: 8,
      paddingBottom: 2,
      borderBottomWidth: 1.5,
      borderBottomColor: accent,
      borderBottomStyle: 'solid',
    },
    leftSectionHeaderLine2: {
      height: 1,
      backgroundColor: accent,
      marginTop: 1.5,
    },
    leftSectionHeader: {
      fontSize: 10.5,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },

    leftBlock: {
      marginBottom: 14,
    },

    // Education entry cột trái
    eduEntry: {
      marginBottom: 8,
    },
    eduDegree: {
      fontSize: 9,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#1e293b',
    },
    eduSchool: {
      fontSize: 8,
      color: '#64748b',
    },
    eduYear: {
      fontSize: 8,
      color: accent,
      fontStyle: 'italic',
      marginTop: 1,
    },

    // Skills cột trái (Không có thanh tiến độ - chỉ dạng danh sách chữ thuần túy)
    skillTextItem: {
      fontSize: 8.5,
      color: '#334155',
      marginBottom: 4,
      paddingLeft: 2,
    },

    // Contact info
    contactRow: {
      marginBottom: 6,
    },
    contactLabel: {
      fontSize: 7.5,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: '#64748b',
      textTransform: 'uppercase',
    },
    contactVal: {
      fontSize: 8.5,
      color: '#1e293b',
    },

    // ===== CỘT PHẢI (RỘNG ~67%) — Nằm trong khung viền pastel =====
    rightColumn: {
      flex: 1,
      backgroundColor: '#ffffff',
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: '#fcd34d', // Viền vàng cam pastel nhạt
      borderStyle: 'solid',
      padding: 20,
      position: 'relative',
    },

    // Header góc phải: Tên + Chức danh (Trái) & Ảnh đại diện tròn (Phải)
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingBottom: 14,
      marginBottom: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#fef08a',
      borderBottomStyle: 'solid',
    },
    headerTextWrap: {
      flex: 1,
      paddingRight: 10,
    },
    fullName: {
      fontSize: 22,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      marginBottom: 3,
    },
    jobTitle: {
      fontSize: 10.5,
      color: accent,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    avatarImg: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 1.5,
      borderColor: accent,
    },

    // Section Right Headings
    rightSectionHeaderContainer: {
      marginBottom: 8,
      paddingBottom: 3,
      borderBottomWidth: 2,
      borderBottomColor: accent,
      borderBottomStyle: 'solid',
    },
    rightSectionHeader: {
      fontSize: 11,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },

    rightBlock: {
      marginBottom: 16,
    },
    paragraphText: {
      fontSize: 8.8,
      color: '#334155',
      lineHeight: 1.45,
      textAlign: 'justify',
    },

    // Work Experience & Projects
    expItem: {
      marginBottom: 12,
    },
    expHeaderRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    expCompany: {
      fontSize: 10,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
      textTransform: 'uppercase',
    },
    expPeriod: {
      fontSize: 8.5,
      color: '#64748b',
    },
    expPosition: {
      fontSize: 9,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: accent,
      marginBottom: 4,
    },
    bulletList: {
      marginTop: 2,
    },
    bulletRow: {
      flexDirection: 'row',
      marginBottom: 3,
      paddingLeft: 2,
    },
    bulletDot: {
      width: 9,
      fontSize: 8.5,
      color: accent,
    },
    bulletText: {
      flex: 1,
      fontSize: 8.5,
      color: '#334155',
      lineHeight: 1.35,
    },

    // Certificates / Bottom Grid
    certRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    certName: {
      fontSize: 9,
      fontFamily: 'Helvetica-Bold',
      fontWeight: 'bold',
      color: primary,
    },
    certDate: {
      fontSize: 8.5,
      color: '#64748b',
    },

    // Footer Page Number
    pageNumber: {
      position: 'absolute',
      bottom: 10,
      right: 16,
      fontSize: 7.5,
      color: '#94a3b8',
    },
  });
};

function renderDoubleHeader(title: string, s: ReturnType<typeof getPastelFrameStyles>) {
  return (
    <View style={s.leftSectionHeaderContainer}>
      <Text style={s.leftSectionHeader}>{title}</Text>
      <View style={s.leftSectionHeaderLine2} />
    </View>
  );
}

export function renderPastelFrame(data: CVData, theme?: CVThemeColors | null) {
  const s = getPastelFrameStyles(theme);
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
        {/* ================= CỘT TRÁI HẸP (NỀN TRẮNG - DOUBLE UNDERLINE HEADINGS) ================= */}
        <View style={s.leftColumn}>
          {/* CONTACT INFO */}
          <View style={s.leftBlock}>
            {renderDoubleHeader('CONTACT', s)}
            {personalInfo.phone && (
              <View style={s.contactRow}>
                <Text style={s.contactLabel}>Phone</Text>
                <Text style={s.contactVal}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactRow}>
                <Text style={s.contactLabel}>Email</Text>
                <Text style={s.contactVal}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {personalInfo.website && (
              <View style={s.contactRow}>
                <Text style={s.contactLabel}>Website</Text>
                <Text style={s.contactVal}>{safeText(personalInfo.website)}</Text>
              </View>
            )}
            {personalInfo.address && (
              <View style={s.contactRow}>
                <Text style={s.contactLabel}>Address</Text>
                <Text style={s.contactVal}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
          </View>

          {/* EDUCATION */}
          {education && education.length > 0 && (
            <View style={s.leftBlock}>
              {renderDoubleHeader('EDUCATION', s)}
              {education.map((edu) => (
                <View key={edu.id} style={s.eduEntry}>
                  <Text style={s.eduDegree}>{safeText(edu.degree)}</Text>
                  <Text style={s.eduSchool}>{safeText(edu.institution)}</Text>
                  <Text style={s.eduYear}>
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* SKILLS (Thuần chữ - Không thanh tiến độ) */}
          {skills && skills.length > 0 && (
            <View style={s.leftBlock}>
              {renderDoubleHeader('SKILLS', s)}
              {skills.map((sk: Skill) => (
                <Text key={sk.id} style={s.skillTextItem}>
                  • {safeText(sk.name)}
                </Text>
              ))}
            </View>
          )}

          {/* LANGUAGES */}
          {languages && languages.length > 0 && (
            <View style={s.leftBlock}>
              {renderDoubleHeader('LANGUAGES', s)}
              {languages.map((lang) => (
                <View key={lang.id} style={s.eduEntry}>
                  <Text style={s.eduDegree}>{safeText(lang.name)}</Text>
                  <Text style={s.eduSchool}>{safeText(lang.level)}</Text>
                </View>
              ))}
            </View>
          )}

          {/* PRIZES AND AWARDS */}
          {awards && awards.length > 0 && (
            <View style={s.leftBlock}>
              {renderDoubleHeader('AWARDS', s)}
              {awards.map((awd) => (
                <View key={awd.id} style={s.eduEntry}>
                  <Text style={s.eduDegree}>{safeText(awd.name)}</Text>
                  {awd.year && <Text style={s.eduYear}>({safeText(awd.year)})</Text>}
                </View>
              ))}
            </View>
          )}

          {/* INTERESTS / HOBBIES */}
          {hobbies && hobbies.length > 0 && (
            <View style={s.leftBlock}>
              {renderDoubleHeader('INTERESTS', s)}
              {hobbies.map((hb) => (
                <Text key={hb.id} style={s.skillTextItem}>
                  • {safeText(hb.name)}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* ================= CỘT PHẢI RỘNG (TRONG KHUNG BO TRÒN VIỀN PASTEL VÀNG) ================= */}
        <View style={s.rightColumn}>
          {/* HEADER TRONG KHUNG */}
          <View style={s.headerRow}>
            <View style={s.headerTextWrap}>
              <Text style={s.fullName}>{safeText(personalInfo.fullName)}</Text>
              {personalInfo.title && (
                <Text style={s.jobTitle}>{safeText(personalInfo.title)}</Text>
              )}
            </View>
            {personalInfo.avatar && (
              <Image style={s.avatarImg} src={personalInfo.avatar} />
            )}
          </View>

          {/* ABOUT ME */}
          {(summary || objective) && (
            <View style={s.rightBlock}>
              <View style={s.rightSectionHeaderContainer}>
                <Text style={s.rightSectionHeader}>ABOUT ME</Text>
              </View>
              <Text style={s.paragraphText}>
                {safeText(summary || objective)}
              </Text>
            </View>
          )}

          {/* WORK EXPERIENCES */}
          {experience && experience.length > 0 && (
            <View style={s.rightBlock}>
              <View style={s.rightSectionHeaderContainer}>
                <Text style={s.rightSectionHeader}>WORK EXPERIENCES</Text>
              </View>
              {experience.map((exp) => (
                <View key={exp.id} style={s.expItem}>
                  <View style={s.expHeaderRow}>
                    <Text style={s.expCompany}>{safeText(exp.company)}</Text>
                    <Text style={s.expPeriod}>
                      {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                    </Text>
                  </View>
                  <Text style={s.expPosition}>{safeText(exp.position)}</Text>

                  {exp.achievements && exp.achievements.length > 0 ? (
                    <View style={s.bulletList}>
                      {exp.achievements.map((bullet, i) => (
                        <View key={i} style={s.bulletRow}>
                          <Text style={s.bulletDot}>•</Text>
                          <Text style={s.bulletText}>{safeText(bullet)}</Text>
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

          {/* PROJECTS & CERTIFICATES */}
          {((certifications && certifications.length > 0) || (projects && projects.length > 0)) && (
            <View style={s.rightBlock}>
              <View style={s.rightSectionHeaderContainer}>
                <Text style={s.rightSectionHeader}>PROJECTS & CERTIFICATES</Text>
              </View>

              {certifications && certifications.map((cert) => (
                <View key={cert.id} style={s.expItem}>
                  <View style={s.certRow}>
                    <Text style={s.certName}>{safeText(cert.name)}</Text>
                    <Text style={s.certDate}>{formatDate(cert.date)}</Text>
                  </View>
                  {cert.issuer && (
                    <Text style={s.paragraphText}>{safeText(cert.issuer)}</Text>
                  )}
                </View>
              ))}

              {projects && projects.map((proj) => (
                <View key={proj.id} style={s.expItem}>
                  <Text style={s.certName}>{safeText(proj.name)}</Text>
                  {proj.description && (
                    <Text style={s.paragraphText}>{safeText(proj.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Page Number */}
          <Text
            style={s.pageNumber}
            render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`}
          />
        </View>
      </Page>
    </Document>
  );
}

export default renderPastelFrame;

// src/components/pdf/templates/professional.tsx
// Template Professional — CV 2 cột với timeline kết nối, gạch chân ngắn, bullet rỗng
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill, Experience, Education, Project, Certification, Language, Hobby, Award } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== PROFESSIONAL (2-COLUMN WITH TIMELINE CONNECTION) TEMPLATE ====================
const getProfessionalStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { primary: theme.primary, accent: theme.accent }
    : { primary: '#000000', accent: '#000000' };
  
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Helvetica',
      fontSize: 9,
      backgroundColor: '#ffffff',
      color: '#111111',
      padding: 50,
      paddingTop: 40,
      paddingBottom: 40,
    },
    
    // ===== HEADER =====
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 16,
      paddingVertical: 2,
    },
    headerLeft: {
      flex: 1,
      flexDirection: 'column',
    },
    headerName: {
      fontSize: 28,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: c.primary,
      marginBottom: 3,
      letterSpacing: 0.3,
    },
    headerTitle: {
      fontSize: 13,
      fontFamily: 'Helvetica',
      fontWeight: 'normal',
      color: '#000000',
      textTransform: 'lowercase',
    },
    headerRight: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 4,
      marginLeft: 30,
      paddingTop: 2,
    },
    contactRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    contactIcon: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: c.primary,
      flexShrink: 0,
    },
    contactText: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#000000',
    },
    
    // ===== DIVIDER =====
    divider: {
      borderBottomWidth: 1,
      borderBottomColor: c.primary,
      borderBottomStyle: 'solid',
      marginVertical: 12,
    },
    
    // ===== SECTION =====
    section: {
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 13,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: c.primary,
      textTransform: 'uppercase',
      marginBottom: 1,
      letterSpacing: 0.5,
    },
    sectionUnderline: {
      width: 50,
      borderBottomWidth: 2.5,
      borderBottomColor: c.primary,
      borderBottomStyle: 'solid',
      marginBottom: 8,
    },
    
    // ===== OBJECTIVE =====
    objectiveText: {
      fontSize: 10,
      fontFamily: 'Helvetica',
      color: '#111111',
      textAlign: 'justify',
      lineHeight: 1.6,
    },
    
    // ===== EXPERIENCE (Timeline layout) =====
    experienceContainer: {
      flexDirection: 'column',
    },
    experienceItem: {
      flexDirection: 'row',
      marginBottom: 12,
    },
    // Left column (company + date)
    experienceLeft: {
      width: '28%',
      paddingRight: 0,
    },
    experienceCompany: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
      marginBottom: 2,
    },
    experienceDate: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#666666',
    },
    // Timeline connector (middle)
    timelineConnector: {
      width: 20,
      alignItems: 'center',
      position: 'relative',
      paddingTop: 2,
    },
    timelineDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: c.primary,
      marginBottom: 0,
    },
    timelineLine: {
      width: 1,
      flex: 1,
      borderLeftWidth: 1,
      borderLeftColor: '#999999',
      borderLeftStyle: 'dashed',
      marginTop: 2,
      minHeight: 20,
    },
    timelineLineLast: {
      width: 1,
      flex: 0,
      borderLeftWidth: 0,
      minHeight: 0,
    },
    // Right column (position + details)
    experienceRight: {
      flex: 1,
      paddingLeft: 8,
    },
    experiencePosition: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
      marginBottom: 4,
    },
    bulletList: {
      flexDirection: 'column',
      gap: 1,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 1.5,
    },
    bulletMark: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#000000',
      marginRight: 6,
      marginTop: 2,
      width: 8,
      textAlign: 'center',
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#111111',
      lineHeight: 1.5,
    },
    
    // ===== BOTTOM: EDUCATION + SKILLS (2 columns) =====
    bottomContainer: {
      flexDirection: 'row',
      gap: 30,
      marginTop: 4,
    },
    bottomColumn: {
      flex: 1,
    },
    educationEntry: {
      marginBottom: 4,
    },
    educationDate: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#666666',
      marginBottom: 1,
    },
    educationField: {
      fontSize: 10,
      fontFamily: 'Helvetica',
      fontWeight: 'bold',
      color: '#111111',
      marginBottom: 1,
    },
    educationInstitution: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
    },
    educationDetail: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
      lineHeight: 1.4,
    },
    
    // Skills list
    skillItem: {
      flexDirection: 'row',
      marginBottom: 3,
    },
    skillName: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      fontWeight: 'bold',
      color: '#111111',
      width: '38%',
    },
    skillLevel: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
      flex: 1,
    },
    
    // ===== PROJECTS =====
    projectEntry: {
      marginBottom: 6,
    },
    projectHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 1,
    },
    projectName: {
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    projectLink: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#666666',
    },
    projectDetail: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
      lineHeight: 1.4,
    },
    projectTech: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#888888',
      marginTop: 1,
    },
    
    // ===== CERTIFICATIONS =====
    certEntry: {
      marginBottom: 4,
    },
    certName: {
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    certIssuer: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
    },
    certDate: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#666666',
    },
    
    // ===== LANGUAGES =====
    languageEntry: {
      marginBottom: 2,
    },
    languageText: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#111111',
    },
    languageLevel: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#666666',
    },
    
    // ===== AWARDS =====
    awardEntry: {
      marginBottom: 3,
    },
    awardName: {
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    awardDetail: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#444444',
    },
    awardYear: {
      fontSize: 8,
      fontFamily: 'Helvetica',
      color: '#666666',
    },
    
    // ===== HOBBIES =====
    hobbyEntry: {
      marginBottom: 2,
    },
    hobbyText: {
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#111111',
    },
  });
};

export const renderProfessionalLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getProfessionalStyles(theme);
  const {
    personalInfo,
    summary,
    objective,
    education,
    experience,
    skills,
    projects,
    certifications = [],
    awards = [],
    languages = [],
    hobbies = [],
  } = data;

  // Helper: split text into bullet lines
  const toBulletLines = (text: string): string[] =>
    text.split('\n').map((l) => l.trim()).filter(Boolean);

  // Helper: render bullet list (hollow circles)
  const renderBulletList = (items: string[]) => {
    if (!items || items.length === 0) return null;
    return (
      <View style={s.bulletList}>
        {items.map((item, index) => (
          <View key={index} style={s.bulletRow}>
            <Text style={s.bulletMark}>○</Text>
            <Text style={s.bulletText}>{safeText(item)}</Text>
          </View>
        ))}
      </View>
    );
  };

  // Helper: get skill description
  const getSkillDescription = (skill: Skill): string => {
 //   if (skill.description) return skill.description;
    if (skill.level) {
      const levels = ['', 'Sơ cấp', 'Trung cấp', 'Khá', 'Thành thạo', 'Chuyên gia'];
      return levels[skill.level] || '';
    }
    return '';
  };

  // Helper: render section header with underline accent
  const renderSectionHeader = (title: string) => (
    <>
      <Text style={s.sectionTitle}>{title}</Text>
      <View style={s.sectionUnderline} />
    </>
  );

  // Helper: render experience item with timeline
  const renderExperienceItem = (exp: Experience, isLast: boolean) => {
    // Collect bullet items
    const bulletItems: string[] = [];
    if (exp.description) {
      const lines = toBulletLines(exp.description);
      if (lines.length > 1) {
        bulletItems.push(...lines);
      } else if (lines.length === 1) {
        bulletItems.push(exp.description);
      }
    }
    if (exp.achievements && exp.achievements.length > 0) {
      bulletItems.push(...exp.achievements);
    }

    return (
      <View key={exp.id} style={s.experienceItem}>
        {/* Left column - Company + Date */}
        <View style={s.experienceLeft}>
          <Text style={s.experienceCompany}>{safeText(exp.company)}</Text>
          <Text style={s.experienceDate}>
            {exp.startDate ? formatDate(exp.startDate) : ''}
            {exp.endDate ? ` - ${formatDate(exp.endDate)}` : ' - Present'}
          </Text>
        </View>
        
        {/* Timeline connector - Dot + Dashed line */}
        <View style={s.timelineConnector}>
          <View style={s.timelineDot} />
          {!isLast && <View style={s.timelineLine} />}
        </View>
        
        {/* Right column - Position + Details */}
        <View style={s.experienceRight}>
          <Text style={s.experiencePosition}>{safeText(exp.position)}</Text>
          {bulletItems.length > 0 && renderBulletList(bulletItems)}
        </View>
      </View>
    );
  };

  // Helper: get skill level text
  const getSkillLevelText = (skill: Skill): string => {
    const desc = getSkillDescription(skill);
    if (desc) return desc;
    return '';
  };

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== HEADER ===== */}
        <View style={s.header}>
          {/* Left column - Name + Title */}
          <View style={s.headerLeft}>
            <Text style={s.headerName}>
              {safeText(personalInfo.fullName) || 'YOUR NAME'}
            </Text>
            <Text style={s.headerTitle}>
              {safeText(personalInfo.title) || ''}
            </Text>
          </View>
          
          {/* Right column - Contact info with solid dots */}
          <View style={s.headerRight}>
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
            {/* Fallback: show LinkedIn or Website if no address */}
            {!personalInfo.address && personalInfo.linkedin && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
              </View>
            )}
            {!personalInfo.address && !personalInfo.linkedin && personalInfo.website && (
              <View style={s.contactRow}>
                <View style={s.contactIcon} />
                <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
              </View>
            )}
          </View>
        </View>

        {/* ===== DIVIDER 1 ===== */}
        <View style={s.divider} />

        {/* ===== OBJECTIVE ===== */}
        {(objective || summary) && (
          <View style={s.section}>
            {renderSectionHeader('MỤC TIÊU NGHỀ NGHIỆP')}
            <Text style={s.objectiveText}>
              {safeText(objective || summary)}
            </Text>
          </View>
        )}

        {/* ===== DIVIDER 2 ===== */}
        <View style={s.divider} />

        {/* ===== EXPERIENCE ===== */}
        {experience && experience.length > 0 && (
          <View style={s.section}>
            {renderSectionHeader('KINH NGHIỆM LÀM VIỆC')}
            <View style={s.experienceContainer}>
              {experience.map((exp, index) => 
                renderExperienceItem(exp, index === experience.length - 1)
              )}
            </View>
          </View>
        )}

        {/* ===== DIVIDER 3 ===== */}
        {experience && experience.length > 0 && (
          <View style={s.divider} />
        )}

        {/* ===== BOTTOM: EDUCATION + SKILLS (2 columns) ===== */}
        <View style={s.bottomContainer}>
          {/* Left column: Education */}
          <View style={s.bottomColumn}>
            {education && education.length > 0 && (
              <View style={s.section}>
                {renderSectionHeader('HỌC VẤN')}
                {education.map((edu: Education) => (
                  <View key={edu.id} style={s.educationEntry}>
                    {edu.startDate && edu.endDate && (
                      <Text style={s.educationDate}>
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </Text>
                    )}
                    <Text style={s.educationField}>
                      {safeText(edu.field || edu.degree)}
                    </Text>
                    <Text style={s.educationInstitution}>
                      {safeText(edu.institution)}
                    </Text>
                    {edu.description && (
                      <Text style={s.educationDetail}>
                        {safeText(edu.description)}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {/* Certifications (if no education or as extra) */}
            {certifications && certifications.length > 0 && education && education.length > 0 && (
              <View style={{ marginTop: 8 }}>
                {renderSectionHeader('CHỨNG CHỈ')}
                {certifications.map((cert: Certification) => (
                  <View key={cert.id} style={s.certEntry}>
                    <Text style={s.certName}>{safeText(cert.name)}</Text>
                    <Text style={s.certIssuer}>{safeText(cert.issuer)}</Text>
                    {cert.date && (
                      <Text style={s.certDate}>{cert.date.split('-')[0]}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
              <View style={education && education.length > 0 ? { marginTop: 8 } : {}}>
                {renderSectionHeader('GIẢI THƯỞNG')}
                {awards.map((award: Award) => (
                  <View key={award.id} style={s.awardEntry}>
                    <Text style={s.awardName}>{safeText(award.name)}</Text>
                    <Text style={s.awardDetail}>{safeText(award.organizer)}</Text>
                    {award.year && (
                      <Text style={s.awardYear}>{safeText(award.year)}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Right column: Skills + Languages + Hobbies */}
          <View style={s.bottomColumn}>
            {skills && skills.length > 0 && (
              <View style={s.section}>
                {renderSectionHeader('KỸ NĂNG')}
                {skills.map((skill: Skill) => (
                  <View key={skill.id} style={s.skillItem}>
                    <Text style={s.skillName}>{safeText(skill.name)}</Text>
                    <Text style={s.skillLevel}>
                      {safeText(getSkillLevelText(skill))}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
              <View style={skills && skills.length > 0 ? { marginTop: 8 } : {}}>
                {renderSectionHeader('NGÔN NGỮ')}
                {languages.map((lang: Language) => (
                  <View key={lang.id} style={s.languageEntry}>
                    <Text style={s.languageText}>
                      {safeText(lang.name)}
                      {lang.level && (
                        <Text style={s.languageLevel}> — {safeText(lang.level)}</Text>
                      )}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Hobbies */}
            {hobbies && hobbies.length > 0 && (
              <View style={languages && languages.length > 0 ? { marginTop: 8 } : {}}>
                {renderSectionHeader('SỞ THÍCH')}
                {hobbies.map((hobby: Hobby) => (
                  <View key={hobby.id} style={s.hobbyEntry}>
                    <Text style={s.hobbyText}>
                      {hobby.icon && `${hobby.icon} `}
                      {safeText(hobby.name)}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* ===== PROJECTS (if space allows) ===== */}
        {projects && projects.length > 0 && (
          <View style={{ marginTop: 14 }}>
            <View style={s.section}>
              {renderSectionHeader('DỰ ÁN')}
              {projects.map((project: Project) => (
                <View key={project.id} style={s.projectEntry}>
                  <View style={s.projectHeader}>
                    <Text style={s.projectName}>{safeText(project.name)}</Text>
                    {project.link && (
                      <Text style={s.projectLink}>{safeText(project.link)}</Text>
                    )}
                  </View>
                  <Text style={s.projectDetail}>{safeText(project.description)}</Text>
                  {project.technologies && project.technologies.length > 0 && (
                    <Text style={s.projectTech}>
                      {project.technologies.map((t) => safeText(t)).join(', ')}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
};

export default renderProfessionalLayout;

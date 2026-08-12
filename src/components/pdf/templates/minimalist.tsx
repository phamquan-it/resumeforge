// src/components/pdf/templates/minimalist.tsx
// Template Minimalist — CV một cột tối giản, phông serif, đường kẻ phân chia màu đen
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill, Experience, Education, Project, Certification, Language, Hobby, Award } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ==================== MINIMALIST (SINGLE-COLUMN, SERIF, DIVIDER LINES) TEMPLATE ====================
const getMinimalistStyles = (theme?: CVThemeColors | null) => {
  const c = theme
    ? { primary: theme.primary, accent: theme.accent }
    : { primary: '#000000', accent: '#000000' };
  
  return StyleSheet.create({
    page: {
      flexDirection: 'column',
      fontFamily: 'Times-Roman',
      fontSize: 10,
      backgroundColor: '#ffffff',
      color: '#111111',
      padding: 50,
      paddingTop: 45,
      paddingBottom: 45,
    },
    
    // ===== HEADER =====
    header: {
      textAlign: 'center',
      marginBottom: 18,
    },
    headerName: {
      fontSize: 28,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: c.primary,
      marginBottom: 4,
      letterSpacing: 0.5,
    },
    headerTitle: {
      fontSize: 14,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: c.primary,
      textTransform: 'uppercase',
      marginBottom: 8,
      letterSpacing: 0.5,
    },
    contactRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 16,
      fontSize: 9,
      fontFamily: 'Helvetica',
      color: '#333333',
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    contactIcon: {
      fontSize: 8,
      color: c.primary,
    },
    contactText: {
      fontSize: 9,
      color: '#333333',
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
      fontSize: 12,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: c.primary,
      textTransform: 'uppercase',
      marginBottom: 6,
      letterSpacing: 0.5,
    },
    
    // ===== OBJECTIVE =====
    objectiveText: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#111111',
      textAlign: 'justify',
      lineHeight: 1.6,
    },
    
    // ===== EDUCATION =====
    educationEntry: {
      marginBottom: 8,
    },
    educationHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    educationSchool: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    educationDate: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#333333',
    },
    educationMajor: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
      marginBottom: 2,
    },
    educationDetail: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#333333',
      lineHeight: 1.4,
    },
    
    // ===== EXPERIENCE =====
    experienceEntry: {
      marginBottom: 12,
    },
    experienceHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    experienceCompany: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    experienceDate: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#333333',
    },
    experiencePosition: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
      marginBottom: 4,
    },
    bulletList: {
      marginLeft: 12,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 3,
    },
    bulletMark: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#111111',
      marginRight: 6,
      width: 12,
    },
    bulletText: {
      flex: 1,
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#111111',
      lineHeight: 1.5,
    },
    
    // ===== SKILLS (2 columns) =====
    skillsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    skillColumn: {
      width: '50%',
    },
    skillRow: {
      flexDirection: 'row',
      marginBottom: 5,
    },
    skillName: {
      width: '40%',
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    skillDescription: {
      width: '60%',
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
      lineHeight: 1.4,
    },
    
    // ===== PROJECTS =====
    projectEntry: {
      marginBottom: 6,
    },
    projectHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 2,
    },
    projectName: {
      fontSize: 11,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    projectLink: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
    },
    projectDetail: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
      lineHeight: 1.4,
    },
    projectTech: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#666666',
      marginTop: 1,
    },
    
    // ===== CERTIFICATIONS =====
    certEntry: {
      marginBottom: 4,
    },
    certHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    certName: {
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    certDate: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#333333',
    },
    certDetail: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
    },
    
    // ===== LANGUAGES =====
    languageEntry: {
      marginBottom: 2,
    },
    languageText: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#111111',
    },
    languageLevel: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
    },
    
    // ===== AWARDS =====
    awardEntry: {
      marginBottom: 4,
    },
    awardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
    },
    awardName: {
      fontSize: 10,
      fontFamily: 'Times-Bold',
      fontWeight: 'bold',
      color: '#111111',
    },
    awardYear: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#333333',
    },
    awardDetail: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
    },
    
    // ===== HOBBIES =====
    hobbyEntry: {
      marginBottom: 2,
    },
    hobbyText: {
      fontSize: 10,
      fontFamily: 'Times-Roman',
      color: '#111111',
    },
    hobbyDesc: {
      fontSize: 9,
      fontFamily: 'Times-Roman',
      color: '#4a4a4a',
    },
  });
};

export const renderMinimalistLayout = (data: CVData, theme?: CVThemeColors | null) => {
  const s = getMinimalistStyles(theme);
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

  // Helper: render bullet list from description or achievements
  const renderBulletList = (items: string[]) => {
    if (!items || items.length === 0) return null;
    return (
      <View style={s.bulletList}>
        {items.map((item, index) => (
          <View key={index} style={s.bulletRow}>
            <Text style={s.bulletMark}>•</Text>
            <Text style={s.bulletText}>{safeText(item)}</Text>
          </View>
        ))}
      </View>
    );
  };

  // Helper: split skills into 2 columns
  const splitSkills = (skillsList: Skill[]) => {
    if (!skillsList || skillsList.length === 0) return [[], []];
    const mid = Math.ceil(skillsList.length / 2);
    return [skillsList.slice(0, mid), skillsList.slice(mid)];
  };

  const [leftSkills, rightSkills] = splitSkills(skills);

  // Helper: render a divider
  const renderDivider = () => <View style={s.divider} />;

  // Helper: get skill description
  const getSkillDescription = (skill: Skill): string => {
  //  if (skill.description) return skill.description;
    if (skill.level) {
      const levels = ['', 'Sơ cấp', 'Trung cấp', 'Khá', 'Thành thạo', 'Chuyên gia'];
      return levels[skill.level] || '';
    }
    return '';
  };

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* ===== HEADER ===== */}
        <View style={s.header}>
          <Text style={s.headerName}>
            {safeText(personalInfo.fullName) || 'YOUR NAME'}
          </Text>
          <Text style={s.headerTitle}>
            {safeText(personalInfo.title) || ''}
          </Text>
          
          <View style={s.contactRow}>
            {personalInfo.phone && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>📞</Text>
                <Text style={s.contactText}>{safeText(personalInfo.phone)}</Text>
              </View>
            )}
            {personalInfo.email && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>✉</Text>
                <Text style={s.contactText}>{safeText(personalInfo.email)}</Text>
              </View>
            )}
            {personalInfo.website && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>🌐</Text>
                <Text style={s.contactText}>{safeText(personalInfo.website)}</Text>
              </View>
            )}
            {personalInfo.address && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>📍</Text>
                <Text style={s.contactText}>{safeText(personalInfo.address)}</Text>
              </View>
            )}
            {personalInfo.linkedin && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>🔗</Text>
                <Text style={s.contactText}>{safeText(personalInfo.linkedin)}</Text>
              </View>
            )}
            {personalInfo.github && (
              <View style={s.contactItem}>
                <Text style={s.contactIcon}>💻</Text>
                <Text style={s.contactText}>{safeText(personalInfo.github)}</Text>
              </View>
            )}
          </View>
        </View>

        {/* ===== DIVIDER 1 ===== */}
        {renderDivider()}

        {/* ===== OBJECTIVE ===== */}
        {(objective || summary) && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>MỤC TIÊU NGHỀ NGHIỆP</Text>
              <Text style={s.objectiveText}>
                {safeText(objective || summary)}
              </Text>
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== EDUCATION ===== */}
        {education && education.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>HỌC VẤN</Text>
              {education.map((edu: Education) => (
                <View key={edu.id} style={s.educationEntry}>
                  <View style={s.educationHeader}>
                    <Text style={s.educationSchool}>
                      {safeText(edu.institution)}
                    </Text>
                    <Text style={s.educationDate}>
                      {edu.startDate ? formatDate(edu.startDate) : ''}
                      {edu.endDate ? ` - ${formatDate(edu.endDate)}` : ''}
                    </Text>
                  </View>
                  <Text style={s.educationMajor}>
                    {safeText(edu.degree)}{edu.field ? `, ${safeText(edu.field)}` : ''}
                  </Text>
                  {edu.description && (
                    <Text style={s.educationDetail}>
                      {safeText(edu.description)}
                    </Text>
                  )}
                </View>
              ))}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== EXPERIENCE ===== */}
        {experience && experience.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>KINH NGHIỆM LÀM VIỆC</Text>
              {experience.map((exp: Experience) => {
                // Collect bullet items from description and achievements
                const bulletItems: string[] = [];
                
                // Parse description into bullet points if it contains newlines
                if (exp.description) {
                  const lines = toBulletLines(exp.description);
                  if (lines.length > 1) {
                    bulletItems.push(...lines);
                  } else if (lines.length === 1) {
                    // Single line description - keep as is
                    bulletItems.push(exp.description);
                  }
                }
                
                // Add achievements as bullet points
                if (exp.achievements && exp.achievements.length > 0) {
                  bulletItems.push(...exp.achievements);
                }

                return (
                  <View key={exp.id} style={s.experienceEntry}>
                    <View style={s.experienceHeader}>
                      <Text style={s.experienceCompany}>
                        {safeText(exp.company)}
                      </Text>
                      <Text style={s.experienceDate}>
                        {exp.startDate ? formatDate(exp.startDate) : ''}
                        {exp.endDate ? ` - ${formatDate(exp.endDate)}` : ' - Present'}
                      </Text>
                    </View>
                    <Text style={s.experiencePosition}>
                      {safeText(exp.position)}
                    </Text>
                    {bulletItems.length > 0 && renderBulletList(bulletItems)}
                  </View>
                );
              })}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== PROJECTS ===== */}
        {projects && projects.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>DỰ ÁN</Text>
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
                      Công nghệ: {project.technologies.map((t) => safeText(t)).join(', ')}
                    </Text>
                  )}
                </View>
              ))}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== SKILLS (2 columns) ===== */}
        {skills && skills.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>KỸ NĂNG</Text>
              <View style={s.skillsContainer}>
                <View style={s.skillColumn}>
                  {leftSkills.map((skill: Skill) => (
                    <View key={skill.id} style={s.skillRow}>
                      <Text style={s.skillName}>{safeText(skill.name)}</Text>
                      <Text style={s.skillDescription}>
                        {safeText(getSkillDescription(skill))}
                      </Text>
                    </View>
                  ))}
                </View>
                <View style={s.skillColumn}>
                  {rightSkills.map((skill: Skill) => (
                    <View key={skill.id} style={s.skillRow}>
                      <Text style={s.skillName}>{safeText(skill.name)}</Text>
                      <Text style={s.skillDescription}>
                        {safeText(getSkillDescription(skill))}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== CERTIFICATIONS ===== */}
        {certifications && certifications.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>CHỨNG CHỈ</Text>
              {certifications.map((cert: Certification) => (
                <View key={cert.id} style={s.certEntry}>
                  <View style={s.certHeader}>
                    <Text style={s.certName}>{safeText(cert.name)}</Text>
                    <Text style={s.certDate}>
                      {cert.date ? cert.date.split('-')[0] : ''}
                    </Text>
                  </View>
                  {cert.issuer && (
                    <Text style={s.certDetail}>{safeText(cert.issuer)}</Text>
                  )}
                </View>
              ))}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== LANGUAGES ===== */}
        {languages && languages.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>NGÔN NGỮ</Text>
              {languages.map((lang: Language) => (
                <View key={lang.id} style={s.languageEntry}>
                  <Text style={s.languageText}>
                    {safeText(lang.name)}
                    {lang.level && (
                      <Text style={s.languageLevel}> — {safeText(lang.level)}</Text>
                    )}
                  </Text>
                  {lang.certificate && (
                    <Text style={s.languageLevel}>
                      {safeText(lang.certificate)}
                      {lang.score && `: ${safeText(lang.score)}`}
                    </Text>
                  )}
                </View>
              ))}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== AWARDS ===== */}
        {awards && awards.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>GIẢI THƯỞNG</Text>
              {awards.map((award: Award) => (
                <View key={award.id} style={s.awardEntry}>
                  <View style={s.awardHeader}>
                    <Text style={s.awardName}>{safeText(award.name)}</Text>
                    <Text style={s.awardYear}>{safeText(award.year)}</Text>
                  </View>
                  {award.organizer && (
                    <Text style={s.awardDetail}>{safeText(award.organizer)}</Text>
                  )}
                  {award.description && (
                    <Text style={s.awardDetail}>{safeText(award.description)}</Text>
                  )}
                </View>
              ))}
            </View>
            {renderDivider()}
          </>
        )}

        {/* ===== HOBBIES ===== */}
        {hobbies && hobbies.length > 0 && (
          <>
            <View style={s.section}>
              <Text style={s.sectionTitle}>SỞ THÍCH</Text>
              {hobbies.map((hobby: Hobby) => (
                <View key={hobby.id} style={s.hobbyEntry}>
                  <Text style={s.hobbyText}>
                    {hobby.icon && `${hobby.icon} `}
                    {safeText(hobby.name)}
                  </Text>
                  {hobby.description && (
                    <Text style={s.hobbyDesc}>{safeText(hobby.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          </>
        )}
      </Page>
    </Document>
  );
};

export default renderMinimalistLayout;

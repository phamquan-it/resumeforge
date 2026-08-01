// src/components/pdf/styles.ts
import { StyleSheet } from '@react-pdf/renderer';
import { type TemplateType, templates } from '../../types/template.types';

// ==================== GENERIC PDF STYLES ====================
// Styles cơ bản dùng cho các template layout chung (single/two/three-column).
// Các template có thiết kế riêng (Rotterdam, Minimal2Col, Mau72, ...) dùng styles riêng
// trong từng module templates/ thay vì dùng hàm này.
export const getPdfStyles = (templateId: TemplateType = 'minimal2col') => {
  const template = templates.find(t => t.id === templateId) || templates[0];
  const colors = template.colors;
  const layout = template.layout;

  return StyleSheet.create({
    page: {
      padding: 40,
      fontFamily: 'Helvetica',
      fontSize: 10,
      backgroundColor: colors.background,
      flexDirection: layout === 'single' ? 'column' : 'row',
    },
    sidebar: {
      width: layout === 'two-column' ? '30%' : layout === 'three-column' ? '25%' : 0,
      paddingRight: layout === 'two-column' ? 15 : layout === 'three-column' ? 10 : 0,
      backgroundColor: colors.sidebar || colors.background,
      padding: 15,
    },
    mainContent: {
      flex: 1,
      paddingLeft: layout === 'two-column' ? 15 : layout === 'three-column' ? 10 : 0,
    },
    header: {
      marginBottom: 20,
      borderBottom: `2 solid ${colors.secondary}`,
      paddingBottom: 10,
    },
    name: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 4,
    },
    title: {
      fontSize: 16,
      color: colors.secondary,
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      fontSize: 9,
      color: colors.text,
    },
    contactItem: {
      marginRight: 10,
    },
    section: {
      marginTop: 15,
      marginBottom: 10,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 8,
      borderBottom: `1 solid ${colors.accent}`,
      paddingBottom: 4,
      letterSpacing: 0.5,
    },
    sectionTitleNoBorder: {
      fontSize: 12,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 6,
      paddingBottom: 2,
      letterSpacing: 0.5,
    },
    item: {
      marginBottom: 10,
    },
    itemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    itemTitle: {
      fontWeight: 'bold',
      fontSize: 11,
      color: colors.primary,
    },
    itemSubtitle: {
      fontSize: 10,
      color: colors.secondary,
    },
    itemDate: {
      fontSize: 9,
      color: '#95a5a6',
    },
    itemDescription: {
      fontSize: 9,
      color: colors.text,
      marginTop: 2,
      lineHeight: 1.4,
    },
    skillRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 5,
    },
    skillTag: {
      backgroundColor: colors.accent + '33',
      padding: '3 8',
      borderRadius: 3,
      fontSize: 8,
      color: colors.primary,
    },
    skillTagSidebar: {
      backgroundColor: colors.accent + '33',
      padding: '2 6',
      borderRadius: 3,
      fontSize: 7,
      color: colors.primary,
      marginBottom: 3,
    },
    summary: {
      fontSize: 9,
      color: colors.text,
      lineHeight: 1.5,
      marginTop: 4,
    },
    objective: {
      fontSize: 9,
      color: colors.primary,
      lineHeight: 1.5,
      marginTop: 4,
      backgroundColor: colors.secondary + '11',
      padding: 8,
      borderRadius: 4,
    },
    certItem: {
      marginBottom: 8,
    },
    certName: {
      fontWeight: 'bold',
      fontSize: 10,
      color: colors.primary,
    },
    certIssuer: {
      fontSize: 9,
      color: colors.secondary,
    },
    certDate: {
      fontSize: 8,
      color: '#95a5a6',
    },
    langItem: {
      marginBottom: 4,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      flexWrap: 'wrap',
    },
    langName: {
      fontWeight: 'bold',
      fontSize: 10,
      color: colors.primary,
      minWidth: 70,
    },
    langLevel: {
      fontSize: 9,
      color: colors.accent,
    },
    langCert: {
      fontSize: 8,
      color: colors.secondary,
    },
    hobbyItem: {
      marginRight: 6,
      marginBottom: 4,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    hobbyText: {
      fontSize: 9,
      color: colors.text,
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    gridItem: {
      width: '30%',
    },
    divider: {
      borderBottom: `1 solid ${colors.secondary}22`,
      marginVertical: 8,
    },
  });
};

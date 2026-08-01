import { StyleSheet } from "@react-pdf/renderer";

export const pdfStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Roboto',
    fontSize: 11,
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #2c3e50',
    paddingBottom: 10,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#3498db',
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    fontSize: 10,
    color: '#555',
  },
  contactItem: {
    marginRight: 10,
  },
  section: {
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    borderBottom: '1 solid #3498db',
    paddingBottom: 4,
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
    fontSize: 12,
    color: '#2c3e50',
  },
  itemSubtitle: {
    fontSize: 11,
    color: '#7f8c8d',
  },
  itemDate: {
    fontSize: 10,
    color: '#95a5a6',
  },
  itemDescription: {
    fontSize: 10,
    color: '#555',
    marginTop: 2,
    lineHeight: 1.4,
  },
  skillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillTag: {
    backgroundColor: '#ecf0f1',
    padding: '4 8',
    borderRadius: 4,
    fontSize: 9,
  },
  summary: {
    fontSize: 10,
    color: '#555',
    lineHeight: 1.5,
    marginTop: 4,
  },
  objective: {
    fontSize: 10,
    color: '#2c3e50',
    lineHeight: 1.5,
    marginTop: 4,
    fontStyle: 'italic',
    backgroundColor: '#f8f9fa',
    padding: 8,
    borderRadius: 4,
  },
});


import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import logo from "../img/logo.png";

interface Workshop {
  workshopId: string;
  workshopName: string;
  description: string;
  price: number;
  quantity: number;
  specialPrice: number;
}

interface MyDocumentProps {
  data: {
    cartId: string;
    totalPrice: number;
    products: Workshop[];
  };
  username: string;
}

const MyDocument = ({ data, username }: MyDocumentProps) => {
  if (!data || !data.products) {
    return (
      <Document>
        <Page size="A4" style={{ padding: 20 }}>
          <Text>Loading or No Data Available.</Text>
        </Page>
      </Document>
    );
  }

  const { cartId, totalPrice, products } = data;

  const styles = StyleSheet.create({
    page: { fontSize: 11, padding: 20 },
    header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
    logo: { width: 300, height: "auto" },
    title: { fontSize: 16, textAlign: "center", marginBottom: 10 },
    section: { marginBottom: 10 },
    bold: { fontWeight: "bold" },
    table: { display: "table", width: "auto", borderStyle: "solid", borderWidth: 1, borderRightWidth: 0, borderBottomWidth: 0 },
    tableRow: { flexDirection: "row" },
    tableColHeader: { borderStyle: "solid", borderWidth: 1, borderLeftWidth: 0, borderTopWidth: 0, backgroundColor: "#DEDEDE", padding: 4, fontWeight: "bold" },
    tableCol: { borderStyle: "solid", borderWidth: 1, borderLeftWidth: 0, borderTopWidth: 0, padding: 4 },
    colWidths: ["15%", "35%", "15%", "10%", "15%"],
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image style={styles.logo} src={logo} />
        </View>

        <View style={styles.section}>
          <Text style={styles.bold}>Email: {username}</Text>
          <Text>
            Order ID: <Text>{cartId}</Text>
          </Text>
          <Text style={styles.bold}>Total Price: {totalPrice} $</Text>
        </View>

        {/* Table */}
        <View style={styles.table}>
          {/* Header */}
          <View style={styles.tableRow}>
            {["ID", "Tên workshop", "Price", "Quantity", "Total Price"].map((header, i) => (
              <Text key={i} style={[styles.tableColHeader, { width: styles.colWidths[i] }]}>{header}</Text>
            ))}
          </View>

          {/* Body */}
          {products.map((p, idx) => (
            <View key={idx} style={styles.tableRow}>
              <Text style={[styles.tableCol, { width: styles.colWidths[0] }]}>{p.workshopId}</Text>
              <Text style={[styles.tableCol, { width: styles.colWidths[1] }]}>{p.workshopName}</Text>
              <Text style={[styles.tableCol, { width: styles.colWidths[2] }]}>{p.price}</Text>
              <Text style={[styles.tableCol, { width: styles.colWidths[3] }]}>{p.quantity}</Text>
              <Text style={[styles.tableCol, { width: styles.colWidths[4] }]}>{p.specialPrice}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default MyDocument;

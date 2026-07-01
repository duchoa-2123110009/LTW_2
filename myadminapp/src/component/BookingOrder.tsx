import {
  ArrayField,
  Datagrid,
  ImageField,
  List,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  useRecordContext,
} from "react-admin";
import PDFButton from "./PDFButton";

const CustomPDFButton = () => {
  const record = useRecordContext();

  if (!record) {
    return <span>Loading...</span>;
  }

  if (!record.id) {
    return <span>No order ID</span>;
  }

  return <PDFButton />;
};

export const BookingOrderList = () => {
  return (
    <List>
      <Datagrid rowClick="show">
        <TextField source="bookingOrderId" label="Mã đơn" />
        <TextField source="totalPrice" label="Total Price" />
      </Datagrid>
    </List>
  );
};

export const BookingOrderShow = () => (
  <Show>
    <SimpleShowLayout>
      <CustomPDFButton />
      <TextField source="bookingOrderId" label="Mã đơn" />
      <NumberField source="totalPrice" label="Total Price" />
      <ArrayField source="products" label="Workshops">
        <Datagrid>
          <TextField source="id" label="Mã workshop" />
          <TextField source="workshopName" label="Tên workshop" />
          <ImageField source="image" label="Image" />
          <TextField source="description" label="Description" />
          <NumberField source="quantity" label="Quantity" />
          <NumberField source="price" label="Price" />
          <NumberField source="discount" label="Discount" />
          <NumberField source="specialPrice" label="Special Price" />
        </Datagrid>
      </ArrayField>
    </SimpleShowLayout>
  </Show>
);

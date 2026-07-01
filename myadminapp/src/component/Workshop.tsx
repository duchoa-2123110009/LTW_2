import {
  Create,
  Datagrid,
  DeleteButton,
  Edit,
  EditButton,
  List,
  NumberField,
  NumberInput,
  ReferenceField,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextField,
  TextInput,
  useRecordContext,
} from "react-admin";
import { Link as RouterLink } from "react-router-dom";
import { DateTimeInput } from "react-admin";

const CustomeImageField = ({ source }: { source: string }) => {
  const record = useRecordContext();

  console.log(record);

  if (!record || !record[source]) {
    return <span>No Image</span>;
  }

  return (
    <RouterLink to={`/workshops/${record.id}/update-image`}>
      <img
        src={record[source]}
        alt="Workshop"
        style={{ width: "100px", height: "auto" }}
      />
    </RouterLink>
  );
};

const postFilters = [
  <TextInput source="search" label="Search" alwaysOn />,
  <ReferenceInput source="workshopTypeId" reference="workshop-types" label="Loại workshop">
    <SelectInput optionText="workshopTypeName" />
  </ReferenceInput>,
];

export const WorkshopList = () => (
  <List filters={postFilters}>
    <Datagrid rowClick={false}>
      <TextField source="workshopId" label="ID" />
      <TextField source="workshopName" label="Tên workshop" />
      <ReferenceField
        source="workshopTypeId"
        reference="workshop-types"
        label="Loại workshop"
      >
        <TextField source="workshopTypeName" />
      </ReferenceField>

      <CustomeImageField source="image" />
      <TextField source="workshopDescription" label="Description" />
      <NumberField source="quantity" label="Quantity" />
      <NumberField source="price" label="Price" />
      <NumberField source="discount" label="Discount" />
      <NumberField source="specialPrice" label="Special Price" />
      <TextField source="address" label="Địa điểm" />
      <NumberField source="duration" label="Phút" />
      <NumberField source="maxParticipants" label="Sức chứa" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

export const WorkshopCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="workshopName" label="Tên workshop" />
      <TextInput source="workshopDescription" label="Description" />
      <NumberInput source="price" label="Price" />
      <NumberInput source="discount" label="Discount" />
      <NumberInput source="specialPrice" label="Special Price" />
      <NumberInput source="quantity" label="Quantity" />
      <DateTimeInput source="schedule" label="Schedule" />
      <NumberInput source="maxParticipants" label="Max Participants" />
      <NumberInput source="duration" label="Duration (minutes)" />
      <TextInput source="instructor" label="Instructor" />
      <TextInput source="address" label="Địa điểm" fullWidth />
      <ReferenceInput
        source="workshopTypeId"
        reference="workshop-types"
        label="Loại workshop"
      >
        <SelectInput optionText="workshopTypeName" />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);

export const WorkshopEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="workshopId" disabled />
      <ReferenceInput
        source="workshopTypeId"
        reference="workshop-types"
        label="Loại workshop"
      >
        <SelectInput optionText="workshopTypeName" />
      </ReferenceInput>
      <TextInput source="workshopName" />
      <TextInput source="image" disabled />
      <TextInput source="workshopDescription" />
      <TextInput source="quantity" />
      <TextInput source="price" />
      <TextInput source="discount" />
      <TextInput source="specialPrice" />
      <TextInput source="address" label="Địa điểm" fullWidth />
      <DateTimeInput source="schedule" label="Ngày giờ" />
      <NumberInput source="maxParticipants" label="Sức chứa tối đa" />
      <NumberInput source="duration" label="Thời lượng (phút)" />
      <TextInput source="instructor" label="Giảng viên" />
    </SimpleForm>
  </Edit>
);

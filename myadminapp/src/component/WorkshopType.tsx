import {
  Create,
  Datagrid,
  DeleteButton,
  Edit,
  EditButton,
  List,
  SimpleForm,
  TextField,
  TextInput,
} from "react-admin";

export const WorkshopTypeList = () => (
  <List>
    <Datagrid>
      <TextField source="workshopTypeId" label="ID" />
      <TextField source="workshopTypeName" label="Tên loại workshop" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

export const WorkshopTypeCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="workshopTypeName" label="Tên loại workshop" />
    </SimpleForm>
  </Create>
);

export const WorkshopTypeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="workshopTypeId" label="ID" disabled />
      <TextInput source="workshopTypeName" label="Tên loại workshop" />
    </SimpleForm>
  </Edit>
);

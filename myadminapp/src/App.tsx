import { Admin, CustomRoutes, ListGuesser, Resource } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./dataProvider";
import { authProvider } from "./authProvider";
import { Dashboard } from "./Dashboard";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import {
  WorkshopTypeCreate,
  WorkshopTypeEdit,
  WorkshopTypeList,
} from "./component/WorkshopType";
import { WorkshopCreate, WorkshopEdit, WorkshopList } from "./component/Workshop";
import { Route } from "react-router";
import { WorkshopImageUpdate } from "./component/WorkshopImageUpdate";
import { BookingOrderList, BookingOrderShow } from "./component/BookingOrder";

export const App = () => (
  <Admin
    authProvider={authProvider}
    layout={Layout}
    dataProvider={dataProvider}
    dashboard={Dashboard}
  >
    <CustomRoutes>
      <Route
        path="/workshops/:id/update-image"
        element={<WorkshopImageUpdate />}
      />
    </CustomRoutes>
    <Resource
      name="workshop-types"
      list={WorkshopTypeList}
      create={WorkshopTypeCreate}
      edit={WorkshopTypeEdit}
      icon={AutoStoriesIcon}
    />
    <Resource
      name="workshops"
      list={WorkshopList}
      create={WorkshopCreate}
      edit={WorkshopEdit}
      icon={Inventory2Icon}
    />
    <Resource
      name="booking-orders"
      list={BookingOrderList}
      show={BookingOrderShow}
      icon={ShoppingCartIcon}
    />
  </Admin>
);

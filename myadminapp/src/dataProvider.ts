import axios from "axios";
import {
  CreateParams,
  CreateResult,
  DataProvider,
  DeleteManyParams,
  DeleteManyResult,
  DeleteParams,
  DeleteResult,
  GetManyParams,
  GetManyReferenceParams,
  GetManyReferenceResult,
  GetManyResult,
  GetOneParams,
  GetOneResult,
  Identifier,
  QueryFunctionContext,
  RaRecord,
  UpdateManyParams,
  UpdateManyResult,
  UpdateParams,
  UpdateResult,
} from "react-admin";

const apiUrl = "http://localhost:8080/api";

const httpClient = {
  get: (url: string) => {
    const token = localStorage.getItem("jwt-token");
    return axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      .then((response) => ({ json: response.data }))
      .catch((error) => {
        console.error("API request failed:", error);
        throw error;
      });
  },

  post: (url: string, data: any) => {
    const token = localStorage.getItem("jwt-token");
    return axios
      .post(url, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      .then((response) => ({ json: response.data }))
      .catch((error) => {
        console.error("API request failed:", error);
        throw error;
      });
  },

  put: (url: string, data: any) => {
    const token = localStorage.getItem("jwt-token");
    return axios
      .put(url, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      .then((response) => ({ json: response.data }))
      .catch((error) => {
        console.error("API request failed:", error);
        throw error;
      });
  },

  delete: (url: string, data: { ids: any[] }) => {
    const token = localStorage.getItem("jwt-token");
    return axios
      .delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        data: data,
        withCredentials: true,
      })
      .then((response) => ({ json: response.data }))
      .catch((error) => {
        console.error("API request failed:", error);
        throw error;
      });
  },
};

export const dataProvider: DataProvider = {
  getList: (
    resource: string,
    {
      pagination = { page: 0, perPage: 10 },
      sort = { field: "id", order: "ASC" },
      filter = {},
    },
  ) => {
    const { page, perPage } = pagination;
    const { field, order } = sort;

    const idFieldMapping: { [key: string]: string } = {
      workshops: "workshopId",
      "workshop-types": "workshopTypeId",
      "booking-orders": "bookingCartId",
    };

    // Determine the ID field based on the resource
    const idField = idFieldMapping[resource] || "id";

    const query = new URLSearchParams({
      pageNumber: page.toString(),
      pageSize: perPage.toString(),
      sortBy: field,
      sortOrder: order,
      ...filter,
    });

    console.log("Request filter:", filter);
    console.log("user email:", localStorage.getItem("username"));

    let url: string;

    if (filter && (filter as any).search) {
      const keyword = (filter as any).search;
      delete (query as any).search;
      url = `${apiUrl}/public/${resource}/keyword/${encodeURIComponent(keyword)}?${new URLSearchParams(query).toString()}`;
    } else if (filter && (filter as any).workshopTypeId) {
      const workshopTypeId = (filter as any).workshopTypeId;
      delete (query as any).workshopTypeId;
      url = `${apiUrl}/public/workshop-types/${workshopTypeId}/${resource}?${new URLSearchParams(query).toString()}`;
    } else if (resource === "booking-orders") {
      url = `${apiUrl}/admin/${resource}`;
    } else {
      url = `${apiUrl}/public/${resource}?${new URLSearchParams(query).toString()}`;
    }

    console.log("Request URL:", url);

    return httpClient.get(url).then(({ json }) => {
      const baseUrl = "http://localhost:8080/api/public/workshops/image/";

      let data;

      if (resource === "booking-orders") {
        const list = json.content || json;
        data = (Array.isArray(list) ? list : []).map((item: any) => ({
          id: item.id || item.bookingCartId,
          ...item,
        }));
      } else {
        data = (json.content || []).map((item: any) => ({
          id: item[idField],
          ...item,
          image: item.image ? `${baseUrl}${item.image}` : null,
        }));
      }

      console.log("✅ Final data list:", data);

      return {
        data,
        total: Array.isArray(data) ? data.length : json.totalElements || 0,
      };
    });
  },

  // --- Lấy 1 bản ghi ---
  getOne: async function <RecordType extends RaRecord = any>(
    resource: string,
    params: GetOneParams<RecordType> & QueryFunctionContext,
  ): Promise<GetOneResult<RecordType>> {
    console.log(
      "GetOne called for resource:",
      resource,
      "with params:",
      params,
    );
    let url: string;
    if (resource === "booking-orders") {
      url = `${apiUrl}/public/users/${localStorage.getItem("username")}/booking-carts/${params.id}`;
    } else {
      url = `${apiUrl}/public/${resource}/${params.id}`;
    }
    const result = await httpClient.get(url);
    console.log("API Response:", result.json);

    const idFileldMapping: { [key: string]: string } = {
      workshops: "workshopId",
      "workshop-types": "workshopTypeId",
      "booking-orders": "bookingCartId",
    };
    const idField = idFileldMapping[resource] || "id";
    const baseUrl = "http://localhost:8080/api/public/workshops/image/";

    let data;

    if (resource === "booking-orders") {
      data = {
        id: result.json[idField],
        totalPrice: result.json.totalPrice,
        products: result.json.products.map((product: any) => ({
          id: product.workshopId,
          workshopName: product.workshopName,
          image: product.image ? `${baseUrl}${product.image}` : null,
          description: product.description,
          quantity: product.quantity,
          price: product.price,
          discount: product.discount,
          specialPrice: product.specialPrice,
          workshopTypeId: product.workshopTypeId,
        })),
      };
    } else {
      data = {
        id: result.json[idField],

        ...result.json,
      };
    }

    return { data };
  },

  getMany: async (
    resource: string,
    params: GetManyParams,
  ): Promise<GetManyResult> => {
    console.log("Request resource:", resource);
    console.log("Request params:", params);

    const idFieldMapping: { [key: string]: string } = {
      workshops: "workshopId",
      "workshop-types": "workshopTypeId",
    };

    const idField = idFieldMapping[resource] || "id";

    const ids = params.ids.join(",");
    let url: string;

    if (resource === "workshops") {
      url = `${apiUrl}/public/workshop-types/${ids}/${resource}`;
    } else {
      url = `${apiUrl}/public/${resource}`;
    }

    console.log("Request URL getMany:", url);

    // Perform the GET requests
    const result = await httpClient.get(url);
    console.log("Request result:", result);
    console.log("Request result JSON:", result.json);

    // Map the results to include the correct 'id' field
    const data = (result.json as any).content.map((item: any) => ({
      id: item[idField],
      ...item,
    }));

    return { data };
  },

  getManyReference: function <RecordType extends RaRecord = any>(
    resource: string,
    params: GetManyReferenceParams & QueryFunctionContext,
  ): Promise<GetManyReferenceResult<RecordType>> {
    throw new Error("Function not implemented.");
  },

  update: async (
    resource: string,
    params: UpdateParams,
  ): Promise<UpdateResult> => {
    const url = `${apiUrl}/admin/${resource}/${params.id}`;
    const data = params.data;

    // Perform the PUT request to update the resource
    const result = await httpClient.put(url, data);

    // Assuming the API response contains the updated data with the correct 'id'
    const updatedData = {
      id: params.id, // Ensure 'id' is included in the response
      ...result.json,
    };

    return { data: updatedData };
  },

  updateMany: function <RecordType extends RaRecord = any>(
    resource: string,
    params: UpdateManyParams,
  ): Promise<UpdateManyResult<RecordType>> {
    throw new Error("Function not implemented.");
  },

  create: async (
    resource: string,
    params: CreateParams,
  ): Promise<CreateResult> => {
    try {
      console.log("Creating resource:", resource, params);

      let url: string;
      if (resource === "workshops") {
        url = `${apiUrl}/admin/workshop-types/${(params.data as any).workshopTypeId}/${resource}`;
        delete (params.data as any).workshopTypeId;

        if (!params.data.image || typeof params.data.image !== "string") {
          (params.data as any).image = "default.png";
        }
      } else {
        url = `${apiUrl}/admin/${resource}`;
      }

      const data = params.data;
      const result = await httpClient.post(url, data);
      const responseData = result.json;

      const idFieldMapping: { [key: string]: string } = {
        workshops: "workshopId",
        "workshop-types": "workshopTypeId",
        "booking-orders": "bookingCartId",
        users: "userId",
      };

      const idField = idFieldMapping[resource] || "id";

      const createdRecord = {
        ...responseData,
        id: responseData[idField] || data[idField] || data.id || Date.now(),
      };

      console.log("✅ Created record:", createdRecord);
      return { data: createdRecord };
    } catch (error) {
      console.error("❌ Error creating resource:", error);
      throw new Error("Tạo mới thất bại. Vui lòng thử lại.");
    }
  },

  delete: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteParams<RecordType>,
  ): Promise<DeleteResult<RecordType>> => {
    try {
      // Construct the URL for the DELETE request
      const url = `${apiUrl}/admin/${resource}/${params.id}`;

      // Perform the DELETE request
      await httpClient.delete(url, {
        data: {
          ids: [params.id], // Assuming you want to pass the ID of the item to delete
        },
      });

      // Return an empty result
      return {
        data: params.previousData as RecordType,
      };
    } catch (error) {
      console.error("API request failed:", error);
      throw new Error("Error deleting record");
    }
  },

  deleteMany: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteManyParams,
  ): Promise<DeleteManyResult> => {
    const { ids } = params;

    try {
      // Create an array of promises for each delete request
      const deletePromises = ids.map((id) => {
        const url = `${apiUrl}/admin/${resource}/${id}`;
        return httpClient.delete(url, {
          data: {
            ids: [id], // Sending the ID as part of the request body, if needed
          },
        });
      });

      // Execute all delete requests in parallel
      await Promise.all(deletePromises);

      // Return the IDs of the deleted records
      return {
        data: ids,
      };
    } catch (error) {
      console.error("API request failed:", error);
      throw new Error("Error deleting records");
    }
  },
};

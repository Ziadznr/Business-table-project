import { ErrorToast } from "../helper/FormHelper";
import { SetAllProduct, SetTotal } from "../redux/state-slice/product-slice";
import { HideLoader, ShowLoader } from "../redux/state-slice/settings-slice";
import store from "../redux/store/store";
import axios from "axios";

const BaseURL = "http://localhost:5000/api/v1";

export async function GetProductList(pageNo, perPage, searchKeyword) {
  const URL = `${BaseURL}/ProductList/${pageNo}/${perPage}/${searchKeyword}`;
  store.dispatch(ShowLoader());

  try {
    const result = await axios.get(URL);
    store.dispatch(HideLoader());

    if (result.status === 200 && result.data.status === "success") {
      const rows = result.data.data[0].Rows;
      const total = result.data.data[0].Total[0].count;

      if (rows.length > 0) {
        store.dispatch(SetAllProduct(rows));
        store.dispatch(SetTotal(total));
      } else {
        store.dispatch(SetAllProduct([]));
        store.dispatch(SetTotal(0));
        ErrorToast("No Data Found");
      }
    } else {
      ErrorToast("Something Went Wrong");
    }
  } catch (error) {
    store.dispatch(HideLoader()); // This should still be called even on error
    ErrorToast("Failed to fetch product list"); // Optional error toast
    return { status: "fail" };
  }
}

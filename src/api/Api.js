import axios from "axios";
import { jobs } from "../mockData";

const baseURL = import.meta.env.VITE_BASE_URL;

export const fetchVacancies = async () => {
  try {
    const response = await axios.get(
      `${baseURL}/api/v1/vacancy/vacancies`
    );
    if (response) {
      return response.data;
    }
  } catch (err) {
    throw err;
  }
};

export const fetchAdditionalFields = async (id) => {
  try {
    const response = await axios.get(
      `${baseURL}/api/v1/vacancy/form?vacancy_id=${id}`
    )
    if(response) {
      return response.data.fields;
    }
  }catch (err) {
    console.log(err,'err')
    throw err
  }
}

export const submitApplication = async (formData) => {
  console.log(formData,'formData before API call')
  try {
    const payload = new FormData();

    payload.append("file", formData.resumeFile);
    payload.append("first_name", formData.firstName);
    payload.append("last_name", formData.lastName);
    payload.append("email", formData.email);
    payload.append("phone", formData.phone);
    payload.append("vacancy_id", formData.vacancyId);
    payload.append("current_company", formData.currentCompany);

    payload.append("additional_fields", JSON.stringify(formData.additional_fields));
    payload.append("questions",JSON.stringify(formData.questions));
    

    const response = await axios.post(
      `${baseURL}/api/v1/vacancy/apply`,
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("API call failed", error);
    throw error.response?.data || error;
  }
};
import { apiRequest } from "./client.js";

export function createReport(payload) {
  return apiRequest("/api/reports", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function listReports() {
  return apiRequest("/api/reports");
}

export function getReport(id) {
  return apiRequest(`/api/reports/${id}`);
}

export function deleteReport(id) {
  return apiRequest(`/api/reports/${id}`, { method: "DELETE" });
}

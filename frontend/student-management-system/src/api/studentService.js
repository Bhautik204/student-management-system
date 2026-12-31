/**
 * studentService.js
 *
 * Student CRUD API service.
 * Refactored for Many-to-Many logic per CONTRACT.md.
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/students
 * @returns {Promise<Student[]>}
 */
export async function getAllStudents() {
    const res = await apiClient.get('/students');
    return res.data;
}

/**
 * GET /api/v1/students/{id}
 * @param {number} id
 * @returns {Promise<Student>}
 */
export async function getStudentById(id) {
    const res = await apiClient.get(`/students/${id}`);
    return res.data;
}

/**
 * POST /api/v1/students
 * @param {object} data { name, email, department }
 * @returns {Promise<Student>}
 */
export async function createStudent(data) {
    const res = await apiClient.post('/students', data);
    return res.data;
}

/**
 * PUT /api/v1/students/{id}
 * @param {number} id
 * @param {object} data
 * @returns {Promise<Student>}
 */
export async function updateStudent(id, data) {
    const res = await apiClient.put(`/students/${id}`, data);
    return res.data;
}

/**
 * DELETE /api/v1/students/{id}
 * @param {number} id
 * @returns {Promise<void>}
 */
export async function deleteStudent(id) {
    await apiClient.delete(`/students/${id}`);
}

/**
 * GET /api/v1/students/{id}/analytics
 * @param {number} id
 * @returns {Promise<Object>} Student analytics data (GPA, trends, etc.)
 */
export async function getStudentAnalytics(id) {
    const res = await apiClient.get(`/students/${id}/analytics`);
    return res.data;
}

/**
 * GET /api/v1/students/{id}/transcript
 * @param {number} id
 * @returns {Promise<Object>} Student academic transcript
 */
export async function getStudentTranscript(id) {
    const res = await apiClient.get(`/students/${id}/transcript`);
    return res.data;
}

/**
 * facultyService.js
 *
 * Faculty API service — uses shared axiosConfig interceptors.
 * Migrated from services/api.js to consolidate API layer.
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/faculty
 * @param {string} search - Optional name keyword
 * @returns {Promise<Faculty[]>}
 */
export async function getAllFaculty(search = '') {
    const res = await apiClient.get('/faculty', {
        params: search ? { search } : {}
    });
    return res.data;
}

/**
 * GET /api/v1/faculty/{id}
 * @param {number} id
 * @returns {Promise<Faculty>}
 */
export async function getFacultyById(id) {
    const res = await apiClient.get(`/faculty/${id}`);
    return res.data;
}

/**
 * GET /api/v1/faculty/courses/{code}/roster
 * @param {string} code - Course code
 * @returns {Promise<Object>} Course roster details (students, grades)
 */
export async function getCourseRoster(code) {
    const res = await apiClient.get(`/faculty/courses/${code}/roster`);
    return res.data;
}

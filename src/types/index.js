/**
 * @typedef {Object} Procurement
 * @property {string} id - Unique identifier
 * @property {string} reference - Reference number
 * @property {string} contract - Contract details
 * @property {string} description - Description
 * @property {string} status - Status (Planned, In Progress, Completed)
 * @property {string} method - Procurement method
 * @property {Date} created_at - Creation timestamp
 * @property {Date} updated_at - Update timestamp
 */

/**
 * @typedef {Object} Amount
 * @property {string} id - Unique identifier
 * @property {string} currency - Currency code (e.g., KHR)
 * @property {number} amount - Amount value
 * @property {string} description - Amount description
 * @property {Date} created_at - Creation timestamp
 */

/**
 * @typedef {Object} Event
 * @property {string} id - Unique identifier
 * @property {Date} event_date - Event date
 * @property {string} event_type - Type of event
 * @property {string} event_value - Event value
 * @property {string} remarks - Additional remarks
 * @property {Date} created_at - Creation timestamp
 */

/**
 * @typedef {Object} Document
 * @property {string} id - Unique identifier
 * @property {string} file_name - Original file name
 * @property {string} file_path - Storage path
 * @property {string} file_url - Download URL
 * @property {Date} doc_date - Document date
 * @property {string} description - Document description
 * @property {Date} created_at - Creation timestamp
 */

import Dexie from 'dexie';

// Import fallback JSON payloads statically
import faqsData from './data/fallback/faqs.json';
import contactData from './data/fallback/contact.json';
import aboutData from './data/fallback/about.json';
import resourceData from './data/fallback/resource.json';
import homeData from './data/fallback/home.json';
import cmmcData from './data/fallback/cmmc.json';
import industryData from './data/fallback/industry.json';
import approachData from './data/fallback/approach.json';
import complianceData from './data/fallback/compliance.json';
import globalData from './data/fallback/global.json';
import blog2362 from './data/fallback/blog_2362.json';
import blog7433 from './data/fallback/blog_7433.json';
import blog2719 from './data/fallback/blog_2719.json';

// Initialize Dexie database
export const db = new Dexie('SpartanLocalDB');

// Define database schema
db.version(1).stores({
  api_cache: 'key' // key-value table: key is endpoint/query key, value contains the cached payload
});

// Dictionary of seed data
const seedData = {
  faqs: faqsData,
  contact: contactData,
  about: aboutData,
  resource: resourceData,
  home: homeData,
  cmmc: cmmcData,
  industry: industryData,
  approach: approachData,
  compliance: complianceData,
  footer: globalData, // mapped to global footer endpoint
  blog_2362: blog2362,
  blog_7433: blog7433,
  blog_2719: blog2719
};

/**
 * Seeds the database if it is empty.
 * Runs inside Dexie's ready hook before database is fully opened.
 */
async function seedDatabase() {
  try {
    const count = await db.api_cache.count();
    if (count === 0) {
      console.log('[DB Cache] Seeding database with fallback JSON data...');
      const records = Object.entries(seedData).map(([key, data]) => ({
        key,
        data,
        updatedAt: Date.now()
      }));
      await db.api_cache.bulkPut(records);
      console.log('[DB Cache] Seeding database completed successfully.');
    }
  } catch (error) {
    console.error('[DB Cache] Failed to seed database:', error);
  }
}

// Hook into Dexie ready lifecycle to perform database seeding
db.on('ready', seedDatabase);

/**
 * Retrieves cached data by its key.
 * @param {string} key - Unique identifier for the cached endpoint response
 * @returns {Promise<any|null>} The cached data payload or null if not found/error
 */
export async function getCache(key) {
  try {
    const record = await db.api_cache.get(key);
    return record ? record.data : null;
  } catch (error) {
    console.error(`[DB Cache] Failed to read key "${key}":`, error);
    return null;
  }
}

/**
 * Saves or updates a data payload in the local database.
 * @param {string} key - Unique identifier for the cached endpoint response
 * @param {any} data - The data payload to cache
 * @returns {Promise<void>}
 */
export async function setCache(key, data) {
  try {
    await db.api_cache.put({
      key,
      data,
      updatedAt: Date.now()
    });
  } catch (error) {
    console.error(`[DB Cache] Failed to write key "${key}":`, error);
  }
}

/**
 * Mock Utilities for CollegeConnect
 */

// --- Storage Mock ---
const storeInS3 = async (buffer, key, options) => {
    console.log(`[Storage] Uploaded ${key} (${buffer.length} bytes)`);
    return `https://mock-s3.com/${key}`;
};

// --- AI Service Mock ---
const matchFaces = async (img1, img2) => {
    console.log('[AI] Comparing faces...');
    // Random confidence for demo, biased towards success
    return { confidence: 95.5 };
};

const extractTextFromImage = async (img) => {
    console.log('[AI] Extracting text (OCR)...');
    return { text: 'STUDENT NAME: Test Student, ID: 123456', expiryDate: '2030-01-01' };
};

// --- Payments Mock ---
const calculatePrice = (amount, unit, start, end) => {
    const durationHours = (new Date(end) - new Date(start)) / 36e5;
    if (unit === 'HOUR') return amount * durationHours;
    if (unit === 'DAY') return amount * (durationHours / 24);
    if (unit === 'WEEK') return amount * (durationHours / 168);
    return amount;
};

const holdFunds = async (userId, amount) => {
    console.log(`[Payment] Holding $${amount} from user ${userId}`);
    return `txn_${Date.now()}_escrow`;
};

const releaseFunds = async (txnId, toUserId) => {
    console.log(`[Payment] Releasing txn ${txnId} to user ${toUserId || 'original owner'}`);
    return true;
};

module.exports = {
    storeInS3,
    matchFaces,
    extractTextFromImage,
    calculatePrice,
    holdFunds,
    releaseFunds
};

---

# How to Add README

Inside your project folder terminal:

## Create README file

```bash id="4s6u7v"
notepad README.md

import { ScanResult } from './types';

export const CODE_PRESETS = [
  {
    id: 'sql-injection',
    name: 'SQL Injection Vulnerability',
    language: 'javascript',
    filename: 'user_repository.js',
    code: `// Express API Route for User Lookup
const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/users/search', async (req, res) => {
  const { username, role } = req.query;
  
  // VULNERABILITY: Unsanitized user input directly concatenated into SQL query
  const query = \`SELECT id, username, email, created_at FROM users WHERE username = '\${username}' AND role = '\${role}'\`;
  
  try {
    const results = await db.raw(query);
    res.json({ success: true, users: results.rows });
  } catch (err) {
    // VULNERABILITY: Verbose database error returned to client
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

module.exports = router;`
  },
  {
    id: 'hardcoded-secret',
    name: 'Hardcoded Secret & Insecure JWT',
    language: 'typescript',
    filename: 'auth_middleware.ts',
    code: `import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// VULNERABILITY: Hardcoded production secret key in source code
const JWT_SECRET = 'super_secret_production_key_2026_do_not_share!';
const AWS_ACCESS_KEY = 'AKIAIOSFODNN7EXAMPLE';
const AWS_SECRET_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';

export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Missing Auth Token' });

  // VULNERABILITY: Algorithm 'none' is allowed, bypassing token signature verification
  jwt.verify(token, JWT_SECRET, { algorithms: ['HS256', 'none'] }, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid Token' });
    (req as any).user = user;
    next();
  });
}`
  },
  {
    id: 'xss-vulnerability',
    name: 'Cross-Site Scripting (XSS)',
    language: 'javascript',
    filename: 'comments_renderer.js',
    code: `import React, { useState } from 'react';

export function CommentWidget({ comments }) {
  const [newComment, setNewComment] = useState('');

  return (
    <div className="comment-list">
      <h3>User Discussion</h3>
      {comments.map((comment, index) => (
        <div key={index} className="comment-card">
          <span className="author">{comment.author}:</span>
          
          {/* VULNERABILITY: Rendering unescaped HTML user input directly */}
          <div 
            className="comment-body"
            dangerouslySetInnerHTML={{ __html: comment.content }}
          />
        </div>
      ))}
    </div>
  );
}`
  },
  {
    id: 'path-traversal',
    name: 'Path Traversal & Insecure File Read',
    language: 'python',
    filename: 'file_service.py',
    code: `import os
from flask import Flask, request, send_file, abort

app = Flask(__name__)
STORAGE_DIR = '/var/www/uploads'

@app.route('/download')
def download_file():
    filename = request.args.get('filename')
    
    # VULNERABILITY: No input validation against path traversal sequences (../)
    file_path = os.path.join(STORAGE_DIR, filename)
    
    if os.path.exists(file_path):
        return send_file(file_path)
    else:
        return abort(404, description="File not found")`
  },
  {
    id: 'clean-code',
    name: 'Secure Code (Clean Example)',
    language: 'typescript',
    filename: 'secure_auth_service.ts',
    code: `import { Request, Response } from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('FATAL: JWT_SECRET environment variable is missing.');
}

export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Invalid payload structure' });
  }

  try {
    // SECURE: Parameterized SQL query prevents SQL Injection
    const query = 'SELECT id, email, password_hash, role FROM users WHERE email = $1';
    const result = await pool.query(query, [email.toLowerCase().trim()]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h', algorithm: 'HS256' }
    );

    return res.json({ token, user: { id: user.id, email: user.email } });
  } catch (error) {
    // SECURE: Generic user-facing message, log detailed error internally
    console.error('Login internal error:', error);
    return res.status(500).json({ message: 'An internal server error occurred' });
  }
}`
  }
];

export const INITIAL_SCANS: ScanResult[] = [
  {
    id: 'scan-101',
    filename: 'auth_middleware.ts',
    language: 'TypeScript',
    scanDate: '2026-07-30 18:42',
    status: 'COMPLETED',
    linesOfCode: 28,
    riskScore: 82,
    riskCategory: 'HIGH RISK',
    durationMs: 1420,
    issuesCount: { critical: 1, high: 2, medium: 1, low: 0, info: 0 },
    codeContent: CODE_PRESETS[1].code,
    vulnerabilities: [
      {
        id: 'vuln-101-1',
        title: 'Hardcoded Cryptographic Secret Key',
        severity: 'CRITICAL',
        line: 5,
        cwe: 'CWE-798',
        owasp: 'A07:2021-Identification and Authentication Failures',
        description: 'Plaintext secret keys found directly in source code repository.',
        impact: 'Attainers can inspect repository or decompiled builds to extract signing keys, impersonate arbitrary users, or decrypt sensitive payloads.',
        recommendation: 'Store credentials in secure environment variables or vault services (e.g. Google Secret Manager, AWS Secrets Manager).',
        vulnerableCode: `const JWT_SECRET = 'super_secret_production_key_2026_do_not_share!';`,
        suggestedFix: `const JWT_SECRET = process.env.JWT_SECRET;\nif (!JWT_SECRET) {\n  throw new Error('JWT_SECRET configuration is missing');\n}`
      },
      {
        id: 'vuln-101-2',
        title: 'Hardcoded AWS API Credentials',
        severity: 'HIGH',
        line: 6,
        cwe: 'CWE-259',
        owasp: 'A07:2021-Identification and Authentication Failures',
        description: 'Hardcoded AWS Access Key ID and Secret Access Key detected.',
        impact: 'Unauthorized access to AWS infrastructure, potentially exposing cloud databases and S3 buckets.',
        recommendation: 'Remove AWS credentials immediately, rotate exposed keys in AWS IAM, and use IAM Roles or environment variables.',
        vulnerableCode: `const AWS_ACCESS_KEY = 'AKIAIOSFODNN7EXAMPLE';\nconst AWS_SECRET_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';`,
        suggestedFix: `// Utilize AWS SDK default credential provider chain (IAM Roles / Environment)\nimport { fromNodeProviderChain } from "@aws-sdk/credential-providers";`
      },
      {
        id: 'vuln-101-3',
        title: 'JWT Token Verification Accepts "none" Algorithm',
        severity: 'HIGH',
        line: 16,
        cwe: 'CWE-347',
        owasp: 'A02:2021-Cryptographic Failures',
        description: 'The JWT verification configuration permits unverified signature payloads via algorithm "none".',
        impact: 'Attackers can tamper with claims and submit forged tokens with no valid cryptographic signature.',
        recommendation: 'Explicitly enforce strong signature algorithms like HS256 or RS256.',
        vulnerableCode: `jwt.verify(token, JWT_SECRET, { algorithms: ['HS256', 'none'] }, ...)`,
        suggestedFix: `jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }, ...)`
      }
    ]
  },
  {
    id: 'scan-102',
    filename: 'user_repository.js',
    language: 'JavaScript',
    scanDate: '2026-07-30 15:18',
    status: 'COMPLETED',
    linesOfCode: 22,
    riskScore: 91,
    riskCategory: 'CRITICAL RISK',
    durationMs: 1850,
    issuesCount: { critical: 2, high: 0, medium: 1, low: 0, info: 1 },
    codeContent: CODE_PRESETS[0].code,
    vulnerabilities: [
      {
        id: 'vuln-102-1',
        title: 'SQL Injection via Concatenated Parameters',
        severity: 'CRITICAL',
        line: 10,
        cwe: 'CWE-89',
        owasp: 'A03:2021-Injection',
        description: 'User input parameters (username, role) are directly concatenated into a raw database query string.',
        impact: 'Attackers can inject malicious SQL payloads to bypass authentication, drop database tables, or extract entire databases.',
        recommendation: 'Use parameterized queries or prepared statements provided by your ORM or SQL client library.',
        vulnerableCode: `const query = \`SELECT id, username, email FROM users WHERE username = '\${username}' AND role = '\${role}'\`;`,
        suggestedFix: `const query = 'SELECT id, username, email FROM users WHERE username = ? AND role = ?';\nconst results = await db.raw(query, [username, role]);`
      },
      {
        id: 'vuln-102-2',
        title: 'Information Exposure Through Error Stack Trace',
        severity: 'CRITICAL',
        line: 16,
        cwe: 'CWE-209',
        owasp: 'A05:2021-Security Misconfiguration',
        description: 'Detailed stack trace and database internal error messages are returned in HTTP responses.',
        impact: 'Reveals internal database schema, table structures, and software versions to malicious actors.',
        recommendation: 'Return generic error messages to API consumers and log internal details securely to server logging.',
        vulnerableCode: `res.status(500).json({ error: err.message, stack: err.stack });`,
        suggestedFix: `console.error('Database query error:', err);\nres.status(500).json({ error: 'An unexpected database error occurred.' });`
      }
    ]
  },
  {
    id: 'scan-103',
    filename: 'comments_renderer.js',
    language: 'JavaScript',
    scanDate: '2026-07-29 11:05',
    status: 'COMPLETED',
    linesOfCode: 20,
    riskScore: 68,
    riskCategory: 'MEDIUM RISK',
    durationMs: 1100,
    issuesCount: { critical: 0, high: 1, medium: 1, low: 1, info: 0 },
    codeContent: CODE_PRESETS[2].code,
    vulnerabilities: [
      {
        id: 'vuln-103-1',
        title: 'Unsanitized HTML Injection (Reflected/Stored XSS)',
        severity: 'HIGH',
        line: 15,
        cwe: 'CWE-79',
        owasp: 'A03:2021-Injection',
        description: 'dangerouslySetInnerHTML used with untrusted user input without DOM sanitization.',
        impact: 'Execution of arbitrary JavaScript in user browsers, leading to session hijacking, cookie theft, or credential harvesting.',
        recommendation: 'Avoid innerHTML rendering or sanitize inputs with DOMPurify.',
        vulnerableCode: `<div dangerouslySetInnerHTML={{ __html: comment.content }} />`,
        suggestedFix: `import DOMPurify from 'dompurify';\n<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.content) }} />`
      }
    ]
  },
  {
    id: 'scan-104',
    filename: 'file_service.py',
    language: 'Python',
    scanDate: '2026-07-28 09:30',
    status: 'COMPLETED',
    linesOfCode: 18,
    riskScore: 78,
    riskCategory: 'HIGH RISK',
    durationMs: 1280,
    issuesCount: { critical: 1, high: 0, medium: 1, low: 0, info: 0 },
    codeContent: CODE_PRESETS[3].code,
    vulnerabilities: [
      {
        id: 'vuln-104-1',
        title: 'Arbitrary File Read via Path Traversal',
        severity: 'CRITICAL',
        line: 12,
        cwe: 'CWE-22',
        owasp: 'A01:2021-Broken Access Control',
        description: 'Unchecked file path parameter passed to filesystem read helper allows parent directory traversal.',
        impact: 'Attackers can read arbitrary system files (e.g. /etc/passwd, configuration files, environment variables).',
        recommendation: 'Sanitize filename parameters with werkzeug.utils.secure_filename and verify resolved path bounds.',
        vulnerableCode: `file_path = os.path.join(STORAGE_DIR, filename)`,
        suggestedFix: `from werkzeug.utils import secure_filename\nsafe_filename = secure_filename(filename)\nfile_path = os.path.abspath(os.path.join(STORAGE_DIR, safe_filename))\nif not file_path.startswith(os.path.abspath(STORAGE_DIR)):\n    return abort(403, "Access denied")`
      }
    ]
  },
  {
    id: 'scan-105',
    filename: 'secure_auth_service.ts',
    language: 'TypeScript',
    scanDate: '2026-07-27 16:12',
    status: 'COMPLETED',
    linesOfCode: 48,
    riskScore: 8,
    riskCategory: 'SAFE',
    durationMs: 950,
    issuesCount: { critical: 0, high: 0, medium: 0, low: 0, info: 0 },
    codeContent: CODE_PRESETS[4].code,
    vulnerabilities: []
  }
];

export const ACTIVITY_CHART_DATA = [
  { date: 'Jul 20', scans: 12, critical: 1, high: 3, medium: 4 },
  { date: 'Jul 22', scans: 18, critical: 2, high: 4, medium: 5 },
  { date: 'Jul 24', scans: 14, critical: 0, high: 2, medium: 3 },
  { date: 'Jul 26', scans: 22, critical: 3, high: 5, medium: 6 },
  { date: 'Jul 28', scans: 29, critical: 1, high: 4, medium: 8 },
  { date: 'Jul 29', scans: 25, critical: 1, high: 3, medium: 7 },
  { date: 'Jul 30', scans: 28, critical: 4, high: 3, medium: 5 }
];

export const RISK_TREND_DATA = [
  { week: 'Week 1', avgRiskScore: 62 },
  { week: 'Week 2', avgRiskScore: 54 },
  { week: 'Week 3', avgRiskScore: 41 },
  { week: 'Week 4', avgRiskScore: 28 }
];

export const SEVERITY_DISTRIBUTION = [
  { name: 'Critical', value: 4, color: '#F43F5E', bg: 'bg-rose-50 text-rose-700 border-rose-200' },
  { name: 'High Risk', value: 12, color: '#F59E0B', bg: 'bg-amber-50 text-amber-700 border-amber-200' },
  { name: 'Medium Risk', value: 18, color: '#3B82F6', bg: 'bg-sky-50 text-sky-700 border-sky-200' },
  { name: 'Low Risk', value: 24, color: '#8B5CF6', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { name: 'Safe / Clean', value: 90, color: '#10B981', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
];

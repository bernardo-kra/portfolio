#!/usr/bin/env node

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import bcrypt from 'bcryptjs';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupAdmin() {
  console.log('🔧 Admin Setup - Portfolio Backend\n');
  
  try {
    // Check that the environment variables are configured
    const requiredEnvVars = [
      'FIREBASE_PROJECT_ID',
      'FIREBASE_PRIVATE_KEY',
      'FIREBASE_CLIENT_EMAIL'
    ];
    
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
      console.error('❌ Required environment variables not found:');
      missingVars.forEach(varName => console.error(`   - ${varName}`));
      console.error('\n💡 Configure the environment variables first!');
      process.exit(1);
    }
    
    // Initialize Firebase
    console.log('🔥 Initializing Firebase...');
    const serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    };
    
    initializeApp({
      credential: cert(serviceAccount)
    });
    
    const db = getFirestore();
    console.log('✅ Firebase connected successfully!');
    
    // Collect the admin data
    console.log('\n📝 Administrator details:');
    const email = (await question('Email: ')).trim().toLowerCase();
    const firstName = await question('First name: ');
    const lastName = await question('Last name: ');
    const password = process.env.PORTFOLIO_ADMIN_PASSWORD;
    if (!password || password.length < 16 || Buffer.byteLength(password, 'utf8') > 72) {
      throw new Error('Set PORTFOLIO_ADMIN_PASSWORD to 16 or more characters (72 bytes max). There is no default password.');
    }
    if (!/^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/.test(email)) throw new Error('Invalid email');
    
    // Hash the password
    console.log('\n🔐 Hashing password...');
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Save to Firestore
    console.log('💾 Saving data to Firestore...');
    await db.collection('users').doc(email).create({
      email,
      firstName,
      lastName,
      password: hashedPassword,
      role: 'admin',
      createdAt: new Date(),
      lastLogin: null
    });
    
    console.log('\n✅ Admin created successfully!');
    console.log(`📧 Email: ${email}`);
    console.log(`👤 Name: ${firstName} ${lastName}`);
    console.log(`🔑 Role: admin`);
    
  } catch (error) {
    console.error('\n❌ Failed to set up admin:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

setupAdmin();

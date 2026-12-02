import { db } from './dist/config/firebase.js';

async function testDatabase() {
  try {
    console.log('🔥 Testing the Firebase connection...');
    
    // Add a test project
    const testProject = {
      title: 'Test Project',
      description: 'Firebase connection test',
      technologies: ['React', 'Firebase', 'Node.js'],
      githubUrl: 'https://github.com/test',
      liveUrl: 'https://test.com',
      createdAt: new Date(),
    };

    const docRef = await db.collection('projects').add(testProject);
    console.log('✅ Project added with ID:', docRef.id);

    // Fetch all projects
    const snapshot = await db.collection('projects').get();
    console.log(`📊 Total projects: ${snapshot.size}`);

    snapshot.forEach(doc => {
      console.log('📄 Project:', doc.id, doc.data().title);
    });

    console.log('🎉 Test completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testDatabase();






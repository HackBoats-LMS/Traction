import { NextRequest } from 'next/server';
import { ObjectId } from 'mongodb';
import { getUsersCollection, getNotificationsCollection } from '@/lib/db-atlas';
import { getSession } from '@/lib/atlas-auth';

// Helper to check admin auth
async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  
  if (session.userId === 'admin_user_id') return session;

  const users = await getUsersCollection();
  const user = await users.findOne({ _id: new ObjectId(session.userId) });
  if (!user || user.role !== 'admin') return null;

  return session;
}

export async function POST(request: NextRequest) {
  try {
    const adminSession = await requireAdmin();
    if (!adminSession) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return Response.json({ error: 'Missing userId' }, { status: 400 });
    }

    const users = await getUsersCollection();
    
    // Clear the location
    const updateFields = {
      updatedAt: new Date(),
      latitude: null,
      longitude: null,
      location: null,
      city: '',
      address: ''
    };

    const result = await users.updateOne(
      { _id: new ObjectId(userId) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: 'User not found' }, { status: 404 });
    }

    // Send a notification to the user
    const notifications = await getNotificationsCollection();
    await notifications.insertOne({
      userId: userId,
      type: 'system',
      title: 'Location Removed',
      message: 'An admin has removed your pinned map location. Please update your location in Settings to appear on the map again.',
      isRead: false,
      createdAt: new Date(),
      actionUrl: '/atlas/settings'
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Admin clear location error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

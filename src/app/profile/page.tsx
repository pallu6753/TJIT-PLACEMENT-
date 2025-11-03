'use client';

import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { User as UserIcon, Mail, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

type UserProfile = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  signUpDate: string;
};

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  const isLoading = isUserLoading || isProfileLoading;

  const fallbackName =
    userProfile?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U';

  const formattedSignUpDate = userProfile?.signUpDate
    ? format(new Date(userProfile.signUpDate), 'MMMM d, yyyy')
    : 'N/A';

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-12 md:px-6 md:py-16">
        <Card className="glassmorphism text-white border-purple-400/50">
          <CardHeader className="text-center items-center space-y-4">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-5 w-64" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    // This can happen briefly while loading or if the doc doesn't exist
    return (
       <div className="container mx-auto max-w-2xl px-4 py-12 md:px-6 md:py-16 text-center">
            <p>Could not load user profile.</p>
       </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 md:px-6 md:py-16">
      <Card className="glassmorphism text-white border-purple-400/50">
        <CardHeader className="text-center items-center space-y-4">
          <Avatar className="h-24 w-24 text-4xl border-2 border-purple-400">
            <AvatarImage src={user?.photoURL || ''} alt="User Profile" />
            <AvatarFallback className="bg-purple-900/50">{fallbackName}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-3xl">
              {userProfile.firstName} {userProfile.lastName}
            </CardTitle>
            <p className="text-white/70">{userProfile.email}</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-6 text-lg">
           <div className="flex items-center gap-4">
             <UserIcon className="h-6 w-6 text-purple-300" />
             <span>{userProfile.firstName} {userProfile.lastName}</span>
           </div>
           <div className="flex items-center gap-4">
             <Mail className="h-6 w-6 text-purple-300" />
             <span>{userProfile.email}</span>
           </div>
           <div className="flex items-center gap-4">
             <Calendar className="h-6 w-6 text-purple-300" />
             <span>Member since {formattedSignUpDate}</span>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}

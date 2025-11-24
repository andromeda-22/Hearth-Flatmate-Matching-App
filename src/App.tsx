import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { SignUpPage } from './components/SignUpPage';
import { LoginPage } from './components/LoginPage';
import { PreferenceFormFlow } from './components/PreferenceFormFlow';
import { MatchesPage } from './components/MatchesPage';
import { MatchDetailPage } from './components/MatchDetailPage';
import { MessagingPage } from './components/MessagingPage';
import { MyProfilePage } from './components/MyProfilePage';
import { SettingsPage } from './components/SettingsPage';
import { FilterDrawer } from './components/FilterDrawer';
import { HousingListingsPage } from './components/HousingListingsPage';
import { HousingDetailPage } from './components/HousingDetailPage';
import { SwipeInterface } from './components/SwipeInterface';
import { PostListingPage } from './components/PostListingPage';
import { BottomNavigation } from './components/BottomNavigation';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { OfflineIndicator } from './components/OfflineIndicator';
import { users } from './data/users';

type Screen = 
  | 'landing'
  | 'signup'
  | 'login'
  | 'preferences'
  | 'matches'
  | 'match-detail'
  | 'messages'
  | 'chat'
  | 'profile'
  | 'settings'
  | 'housing'
  | 'housing-detail'
  | 'swipe'
  | 'post-listing'
  | 'favorites';

function AppContent() {
  const { user, loading, signOut } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedMatchId, setSelectedMatchId] = useState<string>('');
  const [selectedConversationId, setSelectedConversationId] = useState<string>('');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [selectedHousingId, setSelectedHousingId] = useState<string>('');
  const [favoriteListings, setFavoriteListings] = useState<Set<string>>(new Set());
  const [likedUsers, setLikedUsers] = useState<Set<string>>(new Set());
  const [passedUsers, setPassedUsers] = useState<Set<string>>(new Set());
  const [previousScreen, setPreviousScreen] = useState<Screen | null>(null);
  
  // Handle initial routing based on auth state
  useEffect(() => {
    if (!loading) {
      if (user) {
        // User is logged in
        if (user.profileComplete) {
          // Profile complete, go to matches if on auth screens
          if (['landing', 'signup', 'login', 'preferences'].includes(currentScreen)) {
            setCurrentScreen('matches');
          }
        } else {
          // Profile incomplete, go to preferences
          if (currentScreen === 'landing' || currentScreen === 'signup' || currentScreen === 'login') {
            setCurrentScreen('preferences');
          }
        }
      } else if (!isGuestMode) {
        // Not logged in and not in guest mode, redirect to landing if on protected screens
        if (!['landing', 'signup', 'login'].includes(currentScreen)) {
          setCurrentScreen('landing');
        }
      }
    }
  }, [user, loading, isGuestMode]);
  
  const handleSignUpSuccess = () => {
    // After signup, user will be authenticated and context will handle routing
    setCurrentScreen('preferences');
  };
  
  const handleLoginSuccess = () => {
    // After login, useEffect will handle routing based on profile completion
  };
  
  const handleGuestBrowse = () => {
    setIsGuestMode(true);
    setCurrentScreen('matches');
  };
  
  const handleBackToLanding = () => {
    setIsGuestMode(false);
    setCurrentScreen('landing');
  };
  
  const handlePreferencesComplete = (data: any) => {
    console.log('Preferences:', data);
    setCurrentScreen('matches');
  };
  
  const handleMatchClick = (matchId: string) => {
    setSelectedMatchId(matchId);
    setCurrentScreen('match-detail');
  };
  
  const handleMessageClick = (matchId: string) => {
    if (matchId) {
      setSelectedConversationId(matchId);
      setCurrentScreen('chat');
    } else {
      setCurrentScreen('messages');
    }
  };
  
  const handleConversationClick = (id: string) => {
    setSelectedConversationId(id);
    setCurrentScreen('chat');
  };
  
  const handleLogout = async () => {
    await signOut();
    setCurrentScreen('landing');
  };
  
  const handleDeleteAccount = async () => {
    // In future, could call delete API endpoint here
    await signOut();
    setCurrentScreen('landing');
  };
  
  // Determine if we should show bottom navigation
  const showBottomNav = ['matches', 'swipe', 'housing', 'messages', 'profile'].includes(currentScreen);
  
  // Handle bottom navigation clicks
  const handleBottomNavClick = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };
  
  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return (
          <LandingPage
            onGetStarted={() => setCurrentScreen('signup')}
            onLogin={() => setCurrentScreen('login')}
            onGuestBrowse={handleGuestBrowse}
          />
        );
      
      case 'signup':
        return (
          <SignUpPage
            onSignUp={handleSignUpSuccess}
            onNavigateToLogin={() => setCurrentScreen('login')}
            onGuestBrowse={handleGuestBrowse}
          />
        );
      
      case 'login':
        return (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigateToSignUp={() => setCurrentScreen('signup')}
            onGuestBrowse={handleGuestBrowse}
          />
        );
      
      case 'preferences':
        return (
          <PreferenceFormFlow
            onComplete={handlePreferencesComplete}
            onBack={() => setCurrentScreen('landing')}
          />
        );
      
      case 'matches':
        return (
          <>
            <MatchesPage
              onMatchClick={handleMatchClick}
              onMessageClick={handleMessageClick}
              onProfileClick={() => setCurrentScreen('profile')}
              onFilterClick={() => setShowFilterDrawer(true)}
              onBackToLanding={isGuestMode ? handleBackToLanding : undefined}
              onNavigateToHousing={() => setCurrentScreen('housing')}
              onNavigateToSwipe={() => setCurrentScreen('swipe')}
            />
            <FilterDrawer
              isOpen={showFilterDrawer}
              onClose={() => setShowFilterDrawer(false)}
              onApply={(filters) => {
                console.log('Filters applied:', filters);
                setShowFilterDrawer(false);
              }}
            />
          </>
        );
      
      case 'match-detail':
        return (
          <MatchDetailPage
            matchId={selectedMatchId}
            onBack={() => setCurrentScreen('matches')}
            onSendMessage={(id) => {
              setSelectedConversationId(id);
              setCurrentScreen('chat');
            }}
          />
        );
      
      case 'messages':
        return (
          <MessagingPage
            onBack={() => setCurrentScreen('matches')}
            onConversationClick={handleConversationClick}
            onViewProfile={(id) => {
              setSelectedMatchId(id);
              setCurrentScreen('match-detail');
            }}
          />
        );
      
      case 'chat':
        return (
          <MessagingPage
            conversationId={selectedConversationId}
            onBack={() => {
              // Navigate back to the previous screen, or default to messages
              if (previousScreen === 'housing-detail') {
                setPreviousScreen(null);
                setCurrentScreen('housing-detail');
              } else {
                setCurrentScreen('messages');
              }
            }}
            onConversationClick={handleConversationClick}
            onViewProfile={(id) => {
              setSelectedMatchId(id);
              setCurrentScreen('match-detail');
            }}
          />
        );
      
      case 'profile':
        return (
          <MyProfilePage
            onBack={() => setCurrentScreen('matches')}
            onEditPreferences={() => setCurrentScreen('preferences')}
            onChangePhoto={() => console.log('Change photo')}
            onSettings={() => setCurrentScreen('settings')}
          />
        );
      
      case 'settings':
        return (
          <SettingsPage
            onBack={() => setCurrentScreen('profile')}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
          />
        );
      
      case 'housing':
        return (
          <HousingListingsPage
            onBack={() => setCurrentScreen('matches')}
            onViewListing={(listingId) => {
              setSelectedHousingId(listingId);
              setCurrentScreen('housing-detail');
            }}
            currentUserId={user?.id || 'guest'}
            favorites={favoriteListings}
            onToggleFavorite={(listingId) => {
              setFavoriteListings(prev => {
                const newSet = new Set(prev);
                if (newSet.has(listingId)) {
                  newSet.delete(listingId);
                } else {
                  newSet.add(listingId);
                }
                return newSet;
              });
            }}
            onPostListing={() => setCurrentScreen('post-listing')}
          />
        );
      
      case 'housing-detail':
        return (
          <HousingDetailPage
            listingId={selectedHousingId}
            onBack={() => setCurrentScreen('housing')}
            onContact={(userId) => {
              setPreviousScreen('housing-detail');
              setSelectedConversationId(userId);
              setCurrentScreen('chat');
            }}
            isFavorite={favoriteListings.has(selectedHousingId)}
            onToggleFavorite={() => {
              setFavoriteListings(prev => {
                const newSet = new Set(prev);
                if (newSet.has(selectedHousingId)) {
                  newSet.delete(selectedHousingId);
                } else {
                  newSet.add(selectedHousingId);
                }
                return newSet;
              });
            }}
          />
        );
      
      case 'swipe':
        const availableUsers = users.filter(u => 
          u.id !== (user?.id || 'guest') && 
          !likedUsers.has(u.id) && 
          !passedUsers.has(u.id)
        );
        return (
          <SwipeInterface
            users={availableUsers}
            onBack={() => setCurrentScreen('matches')}
            onLike={(userId) => {
              setLikedUsers(prev => new Set([...prev, userId]));
              console.log('Liked user:', userId);
            }}
            onPass={(userId) => {
              setPassedUsers(prev => new Set([...prev, userId]));
              console.log('Passed user:', userId);
            }}
            onViewProfile={(userId) => {
              setSelectedMatchId(userId);
              setCurrentScreen('match-detail');
            }}
            currentUserId={user?.id || 'guest'}
          />
        );
      
      case 'post-listing':
        return (
          <PostListingPage
            onBack={() => setCurrentScreen('housing')}
            onComplete={(listing) => {
              console.log('New listing created:', listing);
              // TODO: Save to database/state
              alert('Listing published successfully! 🎉');
              setCurrentScreen('housing');
            }}
          />
        );
      
      default:
        return <LandingPage onGetStarted={() => setCurrentScreen('signup')} onLogin={() => setCurrentScreen('login')} />;
    }
  };
  
  return (
    <div className="app">
      <div className="animate-fade-in">
        {renderScreen()}
      </div>
      {showBottomNav && (
        <BottomNavigation
          currentScreen={currentScreen}
          onNavigate={handleBottomNavClick}
        />
      )}
      <PWAInstallPrompt />
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
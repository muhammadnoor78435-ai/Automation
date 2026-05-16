import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Modal,
} from 'react-native';

const App = () => {
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupFarm, setSignupFarm] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [forgotUsername, setForgotUsername] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);

  const resetMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleLogin = () => {
    resetMessages();
    if (!username.trim() || !loginPassword.trim()) {
      setErrorMessage('Please enter your username and password.');
      return;
    }
    if (loginPassword.trim().length < 8) {
      setErrorMessage('Password must be at least 8 characters.');
      return;
    }
    setScreen('dashboard');
  };

  const handleSignup = () => {
    resetMessages();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!signupName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(signupEmail.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!signupFarm.trim()) {
      setErrorMessage('Please enter your farm name.');
      return;
    }
    if (signupPassword.trim().length < 8) {
      setErrorMessage('Password must be at least 8 characters.');
      return;
    }
    setErrorMessage('');
    setSuccessMessage('Account created successfully! Logging you in...');
    setTimeout(() => {
      setScreen('dashboard');
      setSuccessMessage('');
    }, 1200);
  };

  const handleForgotPassword = () => {
    resetMessages();
    if (!forgotUsername.trim()) {
      setErrorMessage('Please enter your username.');
      return;
    }
    setSuccessMessage('Reset link sent to your registered email.');
    setTimeout(() => {
      setScreen('login');
      setForgotUsername('');
      setSuccessMessage('');
    }, 1600);
  };

  const MenuModal = () => (
    <Modal animationType="fade" transparent visible={menuVisible}>
      <TouchableOpacity style={styles.modalBack} activeOpacity={1} onPress={() => setMenuVisible(false)}>
        <View style={styles.menuPanel}>
          <TouchableOpacity style={styles.menuClose} onPress={() => setMenuVisible(false)}>
            <Text style={styles.menuCloseText}>×</Text>
          </TouchableOpacity>
          <Text style={styles.menuTitle}>More Options</Text>
          <TouchableOpacity style={styles.menuItem} onPress={() => { setScreen('settings'); setMenuVisible(false); }}>
            <Text style={styles.menuItemText}>Profile</Text>
            <Text style={styles.menuItemSub}>Manage account settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => { setScreen('info'); setMenuVisible(false); }}>
            <Text style={styles.menuItemText}>Support</Text>
            <Text style={styles.menuItemSub}>Get help and product info</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => { setScreen('analytics'); setMenuVisible(false); }}>
            <Text style={styles.menuItemText}>Analytics</Text>
            <Text style={styles.menuItemSub}>See farm insights</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.menuItem, styles.menuLogout]} onPress={() => { setMenuVisible(false); setScreen('login'); }}>
            <Text style={[styles.menuItemText, styles.menuLogoutText]}>Logout</Text>
            <Text style={styles.menuItemSub}>Return to login screen</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  const renderAuthScreen = () => {
    if (screen === 'signup') {
      return (
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join Aqua-X Gen Fish Automation</Text>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#999"
            value={signupName}
            onChangeText={setSignupName}
          />
          <TextInput
            style={styles.input}
            placeholder="farmer@aquagen.com"
            placeholderTextColor="#999"
            keyboardType="email-address"
            value={signupEmail}
            onChangeText={setSignupEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Farm Name"
            placeholderTextColor="#999"
            value={signupFarm}
            onChangeText={setSignupFarm}
          />
          <TextInput
            style={styles.input}
            placeholder="Password (8+ characters)"
            placeholderTextColor="#999"
            secureTextEntry
            value={signupPassword}
            onChangeText={setSignupPassword}
          />
          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
          {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}
          <TouchableOpacity style={styles.primaryButton} onPress={handleSignup}>
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setScreen('login'); resetMessages(); }}>
            <Text style={styles.linkText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (screen === 'forgot') {
      return (
        <View style={styles.card}>
          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>Enter your username to reset password</Text>
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#999"
            value={forgotUsername}
            onChangeText={setForgotUsername}
          />
          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
          {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}
          <TouchableOpacity style={styles.primaryButton} onPress={handleForgotPassword}>
            <Text style={styles.buttonText}>Send Reset Link</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setScreen('login'); resetMessages(); }}>
            <Text style={styles.linkText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.card}>
        <Text style={styles.title}>Aqua-X Gen Fish Automation</Text>
        <Text style={styles.subtitle}>Smart Fish Farm Management</Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={loginPassword}
          onChangeText={setLoginPassword}
        />
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setScreen('forgot'); resetMessages(); }}>
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setScreen('signup'); resetMessages(); }}>
          <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderDashboard = () => (
    <View style={styles.dashboardContainer}>
      <View style={styles.dashboardHeader}>
        <Text style={styles.dashboardTitle}>Dashboard</Text>
        <TouchableOpacity style={styles.menuButton} onPress={() => setMenuVisible(true)}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.dashboardBody} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.statusGrid}>
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Water Temp</Text>
            <Text style={styles.statusValue}>28°C</Text>
          </View>
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Oxygen</Text>
            <Text style={styles.statusValue}>7.8 ppm</Text>
          </View>
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>pH Level</Text>
            <Text style={styles.statusValue}>7.2</Text>
          </View>
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Fish Count</Text>
            <Text style={styles.statusValue}>5,240</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Your Tanks</Text>
        <TouchableOpacity style={styles.tankCard} onPress={() => setScreen('tankdetails')}>
          <Text style={styles.tankName}>Tank 1 - Main Pond</Text>
          <Text style={styles.tankStatus}>All systems normal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tankCard} onPress={() => setScreen('tankdetails')}>
          <Text style={styles.tankName}>Tank 2 - Breeding Pool</Text>
          <Text style={styles.tankStatus}>All systems normal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tankCard, styles.tankWarning]} onPress={() => setScreen('tankdetails')}>
          <Text style={styles.tankName}>Tank 3 - Nursery</Text>
          <Text style={styles.tankStatus}>⚠ Oxygen level low</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );

  const renderScreen = () => {
    switch (screen) {
      case 'dashboard':
        return renderDashboard();
      case 'tankdetails':
        return (
          <View style={styles.dashboardContainer}>
            <View style={styles.dashboardHeader}>
              <TouchableOpacity onPress={() => setScreen('dashboard')}>
                <Text style={styles.backButton}>←</Text>
              </TouchableOpacity>
              <Text style={styles.dashboardTitle}>Tank Details</Text>
              <View style={{ width: 32 }} />
            </View>
            <ScrollView style={styles.dashboardBody} contentContainerStyle={{ paddingBottom: 40 }}>
              <View style={styles.detailCard}>
                <Text style={styles.detailHeading}>Water Quality</Text>
                <Text style={styles.detailRow}>Temperature: 28.5°C</Text>
                <Text style={styles.detailRow}>Dissolved Oxygen: 7.8 ppm</Text>
                <Text style={styles.detailRow}>pH Level: 7.2</Text>
                <Text style={styles.detailRow}>Ammonia: 0.1 ppm</Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.detailHeading}>Feeding System</Text>
                <Text style={styles.detailRow}>Last Feeding: 2h ago</Text>
                <Text style={styles.detailRow}>Daily Feed: 45 kg</Text>
                <Text style={styles.detailRow}>Auto Feeding: Active</Text>
              </View>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('dashboard')}>
                <Text style={styles.buttonText}>Back to Dashboard</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        );
      case 'analytics':
        return (
          <View style={styles.dashboardContainer}>
            <View style={styles.dashboardHeader}>
              <TouchableOpacity onPress={() => setScreen('dashboard')}>
                <Text style={styles.backButton}>←</Text>
              </TouchableOpacity>
              <Text style={styles.dashboardTitle}>Analytics</Text>
              <View style={{ width: 32 }} />
            </View>
            <ScrollView style={styles.dashboardBody} contentContainerStyle={{ paddingBottom: 40 }}>
              <View style={styles.statsBox}>
                <Text style={styles.statsLabel}>Total Fish Growth</Text>
                <Text style={styles.statsValue}>12.5%</Text>
              </View>
              <View style={styles.statsBox}>
                <Text style={styles.statsLabel}>Feed Efficiency</Text>
                <Text style={styles.statsValue}>1.8:1</Text>
              </View>
              <View style={styles.statsBox}>
                <Text style={styles.statsLabel}>Water Quality Score</Text>
                <Text style={styles.statsValue}>94/100</Text>
              </View>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('dashboard')}>
                <Text style={styles.buttonText}>Back to Dashboard</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        );
      case 'settings':
        return (
          <View style={styles.dashboardContainer}>
            <View style={styles.dashboardHeader}>
              <TouchableOpacity onPress={() => setScreen('dashboard')}>
                <Text style={styles.backButton}>←</Text>
              </TouchableOpacity>
              <Text style={styles.dashboardTitle}>Settings</Text>
              <View style={{ width: 32 }} />
            </View>
            <ScrollView style={styles.dashboardBody} contentContainerStyle={{ paddingBottom: 40 }}>
              <View style={styles.detailCard}>
                <Text style={styles.detailHeading}>Notifications</Text>
                <Text style={styles.detailRow}>Temperature Alerts: Enabled</Text>
                <Text style={styles.detailRow}>Oxygen Alerts: Enabled</Text>
                <Text style={styles.detailRow}>Email Notifications: Enabled</Text>
              </View>
              <View style={styles.detailCard}>
                <Text style={styles.detailHeading}>Device Settings</Text>
                <Text style={styles.detailRow}>Paired Devices: 3</Text>
                <Text style={styles.detailRow}>Last Sync: 2 min ago</Text>
              </View>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('dashboard')}>
                <Text style={styles.buttonText}>Back to Dashboard</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        );
      case 'info':
        return (
          <View style={styles.dashboardContainer}>
            <View style={styles.dashboardHeader}>
              <TouchableOpacity onPress={() => setScreen('dashboard')}>
                <Text style={styles.backButton}>←</Text>
              </TouchableOpacity>
              <Text style={styles.dashboardTitle}>About</Text>
              <View style={{ width: 32 }} />
            </View>
            <ScrollView style={styles.dashboardBody} contentContainerStyle={{ paddingBottom: 40 }}>
              <View style={styles.detailCard}>
                <Text style={styles.detailHeading}>Aqua-X Gen</Text>
                <Text style={styles.detailRow}>Smart fish farm automation for real-time monitoring.</Text>
                <Text style={styles.detailRow}>Automated feeding, alerts, and analytics.</Text>
                <Text style={styles.detailRow}>Designed for mobile users on iOS and Android.</Text>
              </View>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen('dashboard')}>
                <Text style={styles.buttonText}>Back to Dashboard</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        );
      default:
        return renderAuthScreen();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1877f2" />
      {renderScreen()}
      <MenuModal />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1877f2',
  },
  card: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f8fbff',
  },
  title: {
    fontSize: 28,
    color: '#102a43',
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#42526e',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    color: '#102a43',
    borderWidth: 1,
    borderColor: '#dfe4ed',
  },
  primaryButton: {
    backgroundColor: '#1877f2',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  linkText: {
    color: '#1877f2',
    textAlign: 'center',
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    color: '#c53030',
    marginBottom: 10,
    fontSize: 14,
  },
  successText: {
    color: '#2b6cb0',
    marginBottom: 10,
    fontSize: 14,
  },
  dashboardContainer: {
    flex: 1,
    backgroundColor: '#f8fbff',
  },
  dashboardHeader: {
    backgroundColor: '#1877f2',
    paddingTop: 22,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dashboardTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  menuButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  menuButtonText: {
    fontSize: 20,
    color: '#1877f2',
    fontWeight: '700',
  },
  dashboardBody: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statusCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statusLabel: {
    color: '#8395a7',
    fontSize: 12,
    marginBottom: 10,
    fontWeight: '600',
  },
  statusValue: {
    fontSize: 26,
    color: '#102a43',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    color: '#102a43',
    fontWeight: '700',
    marginBottom: 14,
    marginTop: 10,
  },
  tankCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  tankWarning: {
    borderWidth: 1,
    borderColor: '#ffb703',
  },
  tankName: {
    fontSize: 16,
    color: '#102a43',
    fontWeight: '700',
  },
  tankStatus: {
    color: '#617d98',
    marginTop: 6,
    fontSize: 14,
  },
  detailCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  detailHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#102a43',
    marginBottom: 12,
  },
  detailRow: {
    color: '#42526e',
    fontSize: 14,
    marginBottom: 8,
  },
  backButton: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
  },
  statsBox: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statsLabel: {
    color: '#8395a7',
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '700',
  },
  statsValue: {
    color: '#102a43',
    fontSize: 28,
    fontWeight: '700',
  },
  modalBack: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  menuPanel: {
    backgroundColor: '#fff',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 30,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  menuClose: {
    alignSelf: 'flex-end',
    padding: 8,
  },
  menuCloseText: {
    fontSize: 28,
    color: '#617d98',
  },
  menuTitle: {
    fontSize: 20,
    color: '#102a43',
    fontWeight: '700',
    marginBottom: 18,
  },
  menuItem: {
    backgroundColor: '#f4f7ff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#102a43',
  },
  menuItemSub: {
    color: '#617d98',
    marginTop: 4,
    fontSize: 13,
  },
  menuLogout: {
    backgroundColor: '#1877f2',
  },
  menuLogoutText: {
    color: '#fff',
  },
});

export default App;

# AQUA-X GEN - TECHNICAL SPECIFICATIONS & FEATURE REQUIREMENTS

## 1. SYSTEM ARCHITECTURE OVERVIEW

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────┐
│            Mobile App / Web Browser                      │
│   (iOS, Android, Web - React/Flutter)                   │
└─────────────────────┬───────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────┐
│         API Gateway / Server                             │
│   (Node.js/Python/Go - RESTful/GraphQL)                │
└─────────────────────┬───────────────────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
┌───────▼──┐  ┌──────▼────┐  ┌────▼──────┐
│ Database │  │ Analytics │  │ Messaging │
│ (MySQL)  │  │ (BigQuery)│  │ (Firebase)│
└──────────┘  └───────────┘  └────┬──────┘
                                   │
┌──────────────────────────────────▼──────────────────────┐
│         IoT Device Network                               │
│   (Sensors, Feeders, Controllers)                       │
└──────────────────────────────────────────────────────────┘
```

---

## 2. AUTHENTICATION & SECURITY

### 2.1 User Authentication
```
Login Flow:
1. User enters email + password
2. Server validates credentials
3. Issues JWT token (valid 24 hours)
4. Refresh token stored securely
5. Token used for API requests
6. Auto-logout after 30 days inactivity

Security Measures:
- Password hashing: bcrypt (salt rounds: 12)
- HTTPS only
- Rate limiting: 5 failed attempts = 30 min lockout
- Two-factor authentication (optional)
- Session management with timeouts
```

### 2.2 User Roles & Permissions
```
Admin
├─ View all farms
├─ Manage users
├─ Billing management
└─ System settings

Farm Owner
├─ Own farm(s)
├─ Invite managers/staff
├─ View analytics
└─ Manage billing

Farm Manager
├─ Assigned farm(s) only
├─ View all data
├─ Manage staff
└─ Configure settings

Staff/Worker
├─ View assigned tank(s)
├─ Log activities
├─ Receive alerts
└─ No configuration access
```

---

## 3. DATABASE SCHEMA

### Core Tables

#### Users Table
```sql
CREATE TABLE users (
    id INT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone VARCHAR(20),
    farm_id INT FOREIGN KEY,
    role ENUM('admin','owner','manager','staff'),
    status ENUM('active','inactive','suspended'),
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    last_login TIMESTAMP
);
```

#### Farms Table
```sql
CREATE TABLE farms (
    id INT PRIMARY KEY,
    owner_id INT FOREIGN KEY,
    farm_name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    type ENUM('freshwater','brackish','marine'),
    total_capacity_tons DECIMAL(10,2),
    number_of_tanks INT,
    status ENUM('active','inactive'),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

#### Tanks Table
```sql
CREATE TABLE tanks (
    id INT PRIMARY KEY,
    farm_id INT FOREIGN KEY,
    tank_name VARCHAR(255),
    tank_type ENUM('pond','tank','cage'),
    capacity_tons DECIMAL(10,2),
    current_fish_count INT,
    status ENUM('active','maintenance','empty'),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

#### Sensors Table
```sql
CREATE TABLE sensors (
    id INT PRIMARY KEY,
    tank_id INT FOREIGN KEY,
    sensor_type ENUM('temperature','oxygen','ph','ammonia'),
    device_id VARCHAR(100) UNIQUE,
    status ENUM('active','inactive','error'),
    last_reading TIMESTAMP,
    created_at TIMESTAMP
);
```

#### Readings Table
```sql
CREATE TABLE sensor_readings (
    id INT PRIMARY KEY,
    sensor_id INT FOREIGN KEY,
    value DECIMAL(10,2),
    unit VARCHAR(10),
    timestamp TIMESTAMP,
    alert_triggered BOOLEAN
);
```

#### Feeding Log Table
```sql
CREATE TABLE feeding_logs (
    id INT PRIMARY KEY,
    tank_id INT FOREIGN KEY,
    amount_kg DECIMAL(10,2),
    scheduled_time TIMESTAMP,
    actual_time TIMESTAMP,
    status ENUM('scheduled','completed','missed'),
    created_at TIMESTAMP
);
```

#### Alerts Table
```sql
CREATE TABLE alerts (
    id INT PRIMARY KEY,
    tank_id INT FOREIGN KEY,
    alert_type VARCHAR(50),
    severity ENUM('info','warning','critical'),
    message TEXT,
    is_resolved BOOLEAN,
    created_at TIMESTAMP,
    resolved_at TIMESTAMP
);
```

---

## 4. CORE FEATURES - DETAILED SPECIFICATIONS

### 4.1 Dashboard Feature

**Purpose**: Central monitoring hub for all farms and tanks

**Components**:
1. **Quick Stats Card**
   - Total active tanks
   - Critical alerts count
   - Connected devices
   - Last sync time

2. **Live Status Grid**
   - Temperature (current, min, max, target)
   - Dissolved Oxygen (current, target range)
   - pH Level (current, target range)
   - Ammonia Level (current, safe threshold)
   - Fish count (current, expected at harvest)
   - System uptime percentage

3. **Tank Overview Cards**
   - Tank name and type
   - Status indicator (green/orange/red)
   - Last reading time
   - Alert count
   - Click to view details

4. **Recent Alerts Panel**
   - Alert type, time, severity
   - Recommended action
   - Dismiss/resolve button

**Data Update Frequency**: Real-time (WebSocket for live updates)
**Caching**: 30-second cache for optimal performance

### 4.2 Tank Monitoring Feature

**Purpose**: Detailed view of individual tank parameters

**Screens**:

#### Tank Overview
```
┌─ Tank Name ──────────────────┐
├─ Status: Active ▪ Online     │
├─ Last Updated: 2 min ago     │
│                              │
│ [Water Quality Section]      │
│ Temperature: 28.5°C ✓        │
│ Oxygen: 7.8 ppm ✓            │
│ pH: 7.2 ✓                    │
│ Ammonia: 0.1 ppm ✓           │
│                              │
│ [Feeding Section]            │
│ Last Feed: 2h ago            │
│ Next Feed: 14:30 (2h left)   │
│ Auto-Feeder: Active          │
│                              │
│ [Fish Status Section]        │
│ Count: 5,240 fish            │
│ Avg Size: 180g               │
│ Growth Rate: 2.1g/day        │
│ Health: Good                 │
└──────────────────────────────┘
```

#### Historical Data
- 24-hour chart for each parameter
- 7-day trend view
- 30-day overview
- Export data as CSV/PDF

#### Alert Configuration
- Set temperature thresholds (min/max)
- Set oxygen thresholds
- Set pH thresholds
- Custom alert levels
- Notification method (push/SMS/email)

### 4.3 Feeding System Feature

**Purpose**: Automated and manual feeding management

**Capabilities**:

1. **Feeding Schedule**
   - Set feeding times (e.g., 6am, 12pm, 6pm, 10pm)
   - Quantity per feeding (manual entry or ML recommendation)
   - Feeding profile templates (e.g., "Growing Phase", "Finishing Phase")

2. **Auto-Feeder Integration**
   - Send schedule to IoT device
   - Receive completion confirmation
   - Alert if feeding failed
   - Manual override capability

3. **Feeding Analytics**
   - Total feed used (daily/weekly/monthly)
   - Cost tracking ($/kg)
   - Feed conversion ratio (feed used/weight gain)
   - Efficiency score

4. **Feed Optimization**
   - AI suggests optimal feeding based on growth
   - Account for temperature changes
   - Account for fish size progression
   - Cost-benefit analysis

### 4.4 Alerts & Notifications Feature

**Purpose**: Proactive monitoring and issue detection

**Alert Types**:

| Alert Type | Trigger | Severity | Action |
|-----------|---------|----------|--------|
| Temperature High | >32°C | Warning | Reduce temp, check heater |
| Temperature Low | <24°C | Warning | Increase temp |
| Oxygen Low | <5 ppm | Critical | Increase aeration immediately |
| pH High | >7.8 | Warning | Adjust pH |
| pH Low | <6.5 | Warning | Add buffer |
| Ammonia High | >0.5 ppm | Critical | Partial water change |
| Device Offline | No reading 30min | Warning | Check device connection |
| Feeding Failed | Feeder error | Warning | Check feeder |

**Notification Methods**:
- Push notification (app)
- SMS (for critical alerts)
- Email (daily summary)
- In-app notification panel

### 4.5 Analytics & Reports Feature

**Purpose**: Data-driven insights and decision support

**Metrics Displayed**:

1. **Growth Analytics**
   - Daily/weekly/monthly weight gain
   - Growth rate projection
   - Estimated harvest date
   - Projected yield (weight/count)

2. **Feed Efficiency**
   - Feed conversion ratio (FCR)
   - Feed cost per kg gained
   - Feed waste estimation
   - Feeding pattern optimization

3. **Water Quality Trends**
   - Average daily temperature
   - Oxygen level history
   - pH stability
   - Quality score (composite metric)

4. **Farm Performance**
   - Production capacity utilization
   - System uptime %
   - Alert frequency
   - Disease incident tracking

5. **Financial Metrics**
   - Monthly operational cost
   - Feed cost breakdown
   - Estimated revenue
   - Profit projections

**Report Types**:
- Daily summary (auto-generated)
- Weekly report (email)
- Monthly report (PDF downloadable)
- Custom date range reports
- Comparative reports (tank vs tank)

### 4.6 Settings & Configuration

**Account Settings**:
- Profile information
- Password change
- Privacy settings
- Data export

**Notification Settings**:
- Alert thresholds
- Notification frequency
- Preferred contact methods
- Alert types to receive

**Device Management**:
- Pair new IoT devices
- Name/rename devices
- Remove devices
- Check device status/battery
- Update device firmware

**Tank Configuration**:
- Tank specifications (size, type)
- Species being raised
- Expected stocking density
- Target harvest date
- Custom parameters

**User Management** (for farm owners):
- Add/remove staff members
- Set user roles
- View activity logs
- Manage permissions

---

## 5. MOBILE APP SPECIFICATIONS

### Platform Requirements

**iOS**
- Minimum iOS 13.0
- iPhone 6 and later
- 50MB storage required
- Portrait orientation primary

**Android**
- Minimum Android 8.0
- 100MB storage required
- Portrait orientation primary
- Landscape support

### Screen Sizes
```
Minimum: 4.5 inches (mobile)
Maximum: 6.5 inches (large phone/tablet)
Responsive design for all sizes
Safe area consideration for notch
```

### Performance Requirements
- First load: <3 seconds
- Screen transitions: <500ms
- API response: <2 seconds
- Offline capability: Read last 24h data
- Battery: <5% drain per hour

### Storage Requirements
- Local cache: 50MB
- User data: 1MB
- Media: 10MB
- Sync on WiFi recommended

---

## 6. WEB APPLICATION SPECIFICATIONS

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- IE not supported

### Screen Sizes
```
Mobile: 320px - 480px
Tablet: 481px - 1024px
Desktop: 1025px - 1920px
Ultra-wide: 1921px+
Responsive breakpoints: 480px, 768px, 1024px, 1440px
```

### Performance
- Page load: <3 seconds
- Time to interactive: <5 seconds
- Lighthouse score: >90
- SEO optimized

---

## 7. IoT DEVICE SPECIFICATIONS

### Sensor Suite for Single Tank

**Temperature Sensor**
- Type: DS18B20 or similar
- Range: 0-50°C
- Accuracy: ±0.5°C
- Update frequency: Every 5 minutes
- Battery life: 2 years

**Dissolved Oxygen Sensor**
- Type: Optical or electrochemical
- Range: 0-20 ppm
- Accuracy: ±0.5 ppm
- Update frequency: Every 10 minutes
- Battery life: 1 year

**pH Sensor**
- Type: pH electrode
- Range: 0-14 pH
- Accuracy: ±0.2 pH
- Update frequency: Every 10 minutes
- Calibration: Monthly

**Ammonia/Nitrite Sensor**
- Type: Ion-selective electrode
- Range: 0-10 ppm
- Accuracy: ±0.1 ppm
- Update frequency: Every 30 minutes
- Calibration: Monthly

### Feeder Device
- Capacity: 5-10kg
- Motor: Stepper motor (precise portions)
- Power: 12V DC
- Network: WiFi or LoRaWAN
- Battery backup: 4 hours
- Hopper sensor: Detects empty condition
- Water-resistant rating: IP67

### Gateway/Controller
- Process sensor data locally
- WiFi connectivity (backup: LTE)
- Cloud sync frequency: Every 5 minutes
- Local storage: 30-day data buffer
- Power: 110-240V AC with battery backup
- Cloud connectivity: Dual redundancy

### Hardware Cost
- Sensor kit (4 sensors): $150-250
- Auto-feeder unit: $400-600
- Gateway/controller: $200-300
- Installation kit: $50-100
- **Total per tank: $800-1,250**

---

## 8. CLOUD INFRASTRUCTURE

### Hosting
- Cloud Provider: AWS/Google Cloud/Azure
- Primary region: Southeast Asia
- Backup region: Central Asia
- CDN: CloudFront/Google Cloud CDN

### Services
- Application: Managed container (ECS/Cloud Run)
- Database: Managed SQL (RDS/Cloud SQL)
- Cache: Redis cluster
- File storage: S3/Google Cloud Storage
- Analytics: BigQuery/Athena
- Message queue: SQS/Pub/Sub
- Email: SendGrid/AWS SES
- SMS: Twilio

### Scalability
- Auto-scaling: 2-100 instances
- Database: Read replicas for analytics
- Load balancing: Multi-region
- Rate limiting: 1,000 API calls per user per hour

### Security
- Encryption: TLS 1.3 in transit, AES-256 at rest
- WAF: AWS WAF/Google Cloud Armor
- DDoS protection: Enabled
- Backup: Daily snapshots, 30-day retention
- Disaster recovery: RTO <4 hours, RPO <1 hour

### Estimated Monthly Cost
```
Compute: $500-800
Database: $300-500
Storage: $100-200
CDN/Transfer: $200-300
Other services: $200-300
Total: $1,300-2,100/month for 1,000 users
```

---

## 9. API SPECIFICATIONS

### Main Endpoints

#### Authentication
```
POST /api/auth/login
POST /api/auth/signup
POST /api/auth/logout
POST /api/auth/refresh-token
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

#### User Management
```
GET /api/users/profile
PUT /api/users/profile
PUT /api/users/password
GET /api/users/preferences
PUT /api/users/preferences
```

#### Farms
```
GET /api/farms
POST /api/farms
GET /api/farms/{id}
PUT /api/farms/{id}
DELETE /api/farms/{id}
```

#### Tanks
```
GET /api/farms/{farmId}/tanks
POST /api/farms/{farmId}/tanks
GET /api/tanks/{id}
PUT /api/tanks/{id}
DELETE /api/tanks/{id}
```

#### Sensor Data
```
GET /api/tanks/{tankId}/sensors
GET /api/sensors/{sensorId}/readings
GET /api/sensors/{sensorId}/readings?from=2026-01-01&to=2026-01-31
POST /api/sensors/{sensorId}/readings (from IoT device)
```

#### Feeding
```
GET /api/tanks/{tankId}/feeding-logs
POST /api/tanks/{tankId}/feed-now
PUT /api/tanks/{tankId}/feeding-schedule
GET /api/tanks/{tankId}/feed-recommendation
```

#### Alerts
```
GET /api/tanks/{tankId}/alerts
PUT /api/alerts/{alertId}/resolve
GET /api/alerts/active
POST /api/alerts/configure
```

#### Analytics
```
GET /api/tanks/{tankId}/analytics/growth
GET /api/tanks/{tankId}/analytics/feed-efficiency
GET /api/tanks/{tankId}/analytics/water-quality
GET /api/farms/{farmId}/analytics/summary
GET /api/tanks/{tankId}/report?type=daily&date=2026-01-15
```

### API Response Format
```json
{
  "success": true,
  "data": { /* response data */ },
  "error": null,
  "timestamp": "2026-01-15T10:30:00Z",
  "requestId": "req_abc123"
}
```

---

## 10. DEVELOPMENT ROADMAP

### Phase 1: MVP (Months 1-3)
- ✅ Basic auth system
- ✅ Dashboard with single tank
- ✅ Temperature/oxygen monitoring
- ✅ Manual feeding log
- ✅ Basic alerts
- ✅ iOS/Android apps

### Phase 2: Beta (Months 4-6)
- Multi-tank support
- Auto-feeder integration
- Analytics dashboard
- SMS alerts
- Web application
- Offline mode

### Phase 3: Launch (Months 7-9)
- All features fully tested
- Performance optimization
- Security audit
- Marketing launch
- Customer support setup

### Phase 4: Enhancement (Months 10-12)
- AI recommendations
- Advanced analytics
- API for integrations
- White-label option
- Scale infrastructure

---

## 11. TESTING REQUIREMENTS

### Unit Testing
- Target: 80%+ code coverage
- Framework: Jest (JS), Pytest (Python)
- Automated on each commit

### Integration Testing
- API endpoint testing
- Database transaction testing
- IoT device communication
- Third-party service integration

### Performance Testing
- Load test: 1,000 concurrent users
- Stress test: 5,000 concurrent users
- Soak test: 24-hour sustained load
- Database query optimization: <500ms

### Security Testing
- OWASP Top 10 penetration test
- SQL injection testing
- XSS vulnerability scan
- CSRF protection validation
- API rate limiting test

### User Acceptance Testing
- Beta tester program (50 farmers)
- 30-day trial period
- Feedback collection
- Bug fixing iteration

---

## 12. MONITORING & ANALYTICS

### Application Monitoring
- Error rate: Target <0.1%
- API response time: Target <1s
- Uptime: Target 99.9%
- Daily active users tracking
- Feature usage analytics

### IoT Device Monitoring
- Device heartbeat: Every 5 minutes
- Battery level tracking
- Signal strength monitoring
- Sensor accuracy validation
- Automatic alert on device failure

### Database Monitoring
- Query performance tracking
- Connection pool monitoring
- Backup success verification
- Storage growth tracking
- Slow query identification

### Business Metrics
- Daily active users (DAU)
- Monthly active users (MAU)
- Churn rate
- Feature adoption rate
- Customer satisfaction (NPS)
- Support ticket metrics

---

*Technical Specifications Version: 1.0*
*Date: May 16, 2026*
*Framework: Agile Development*

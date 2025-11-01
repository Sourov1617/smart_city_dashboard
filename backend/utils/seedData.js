import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import CityZone from '../models/CityZone.js';
import Sensor from '../models/Sensor.js';
import Alert from '../models/Alert.js';

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await CityZone.deleteMany({});
    await Sensor.deleteMany({});
    await Alert.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = await User.insertMany([
      {
        username: 'admin',
        email: 'admin@smartcity.com',
        password: hashedPassword,
        role: 'admin',
        fullName: 'System Administrator',
        department: 'IT Department',
        phone: '+1234567890',
        isActive: true
      },
      {
        username: 'officer1',
        email: 'officer@smartcity.com',
        password: hashedPassword,
        role: 'officer',
        fullName: 'John Officer',
        department: 'Traffic Management',
        phone: '+1234567891',
        isActive: true
      },
      {
        username: 'citizen1',
        email: 'citizen@smartcity.com',
        password: hashedPassword,
        role: 'citizen',
        fullName: 'Jane Citizen',
        phone: '+1234567892',
        isActive: true
      }
    ]);

    console.log('✅ Created users');

    // Create city zones
    const zones = await CityZone.insertMany([
      {
        name: 'Downtown',
        code: 'DT01',
        type: 'commercial',
        area: 15.5,
        population: 45000,
        boundary: {
          type: 'Polygon',
          coordinates: [[
            [-74.0060, 40.7128],
            [-74.0050, 40.7128],
            [-74.0050, 40.7138],
            [-74.0060, 40.7138],
            [-74.0060, 40.7128]
          ]]
        },
        center: {
          type: 'Point',
          coordinates: [-74.0055, 40.7133]
        },
        description: 'Central business district',
        metrics: {
          trafficDensity: 85,
          airQualityIndex: 68,
          wasteCollectionRate: 92,
          energyConsumption: 1250
        }
      },
      {
        name: 'Riverside',
        code: 'RS01',
        type: 'residential',
        area: 22.3,
        population: 78000,
        boundary: {
          type: 'Polygon',
          coordinates: [[
            [-74.0080, 40.7100],
            [-74.0070, 40.7100],
            [-74.0070, 40.7110],
            [-74.0080, 40.7110],
            [-74.0080, 40.7100]
          ]]
        },
        center: {
          type: 'Point',
          coordinates: [-74.0075, 40.7105]
        },
        description: 'Quiet residential area',
        metrics: {
          trafficDensity: 42,
          airQualityIndex: 45,
          wasteCollectionRate: 88,
          energyConsumption: 890
        }
      },
      {
        name: 'Industrial Park',
        code: 'IP01',
        type: 'industrial',
        area: 30.8,
        population: 12000,
        boundary: {
          type: 'Polygon',
          coordinates: [[
            [-74.0100, 40.7150],
            [-74.0090, 40.7150],
            [-74.0090, 40.7160],
            [-74.0100, 40.7160],
            [-74.0100, 40.7150]
          ]]
        },
        center: {
          type: 'Point',
          coordinates: [-74.0095, 40.7155]
        },
        description: 'Manufacturing and logistics hub',
        metrics: {
          trafficDensity: 65,
          airQualityIndex: 78,
          wasteCollectionRate: 85,
          energyConsumption: 2340
        }
      },
      {
        name: 'Tech Hub',
        code: 'TH01',
        type: 'mixed',
        area: 18.2,
        population: 35000,
        boundary: {
          type: 'Polygon',
          coordinates: [[
            [-74.0040, 40.7140],
            [-74.0030, 40.7140],
            [-74.0030, 40.7150],
            [-74.0040, 40.7150],
            [-74.0040, 40.7140]
          ]]
        },
        center: {
          type: 'Point',
          coordinates: [-74.0035, 40.7145]
        },
        description: 'Technology and startup district',
        metrics: {
          trafficDensity: 58,
          airQualityIndex: 52,
          wasteCollectionRate: 95,
          energyConsumption: 1480
        }
      }
    ]);

    console.log('✅ Created city zones');

    // Create sensors
    const sensors = [];
    const sensorTypes = ['traffic', 'pollution', 'waste', 'energy', 'water', 'temperature'];
    
    zones.forEach((zone, zoneIndex) => {
      sensorTypes.forEach((type, typeIndex) => {
        const baseValue = {
          traffic: Math.floor(Math.random() * 100),
          pollution: Math.floor(Math.random() * 150),
          waste: Math.floor(Math.random() * 100),
          energy: Math.floor(Math.random() * 500) + 500,
          water: Math.floor(Math.random() * 200) + 100,
          temperature: Math.floor(Math.random() * 15) + 15
        };

        sensors.push({
          sensorId: `${zone.code}-${type.toUpperCase()}-${typeIndex + 1}`,
          name: `${zone.name} ${type.charAt(0).toUpperCase() + type.slice(1)} Sensor`,
          type: type,
          zone: zone._id,
          location: {
            type: 'Point',
            coordinates: [
              zone.center.coordinates[0] + (Math.random() * 0.002 - 0.001),
              zone.center.coordinates[1] + (Math.random() * 0.002 - 0.001)
            ]
          },
          value: baseValue[type],
          unit: type === 'pollution' ? 'AQI' : type === 'traffic' ? 'vehicles/hr' : type === 'waste' ? '%' : type === 'energy' ? 'kWh' : type === 'water' ? 'L/min' : '°C',
          status: 'active',
          metadata: {
            manufacturer: 'SmartSensor Inc.',
            model: `SS-${type.toUpperCase()}-2024`
          }
        });
      });
    });

    await Sensor.insertMany(sensors);
    console.log('✅ Created sensors');

    // Create alerts
    const alerts = [
      {
        title: 'High Traffic Congestion',
        description: 'Traffic density exceeds normal levels in downtown area',
        type: 'traffic',
        severity: 'high',
        status: 'active',
        zone: zones[0]._id,
        location: {
          type: 'Point',
          coordinates: zones[0].center.coordinates
        },
        threshold: {
          value: 80,
          exceeded: 85,
          unit: 'vehicles/hr'
        },
        reportedBy: users[1]._id
      },
      {
        title: 'Poor Air Quality Detected',
        description: 'Air quality index is in unhealthy range',
        type: 'pollution',
        severity: 'critical',
        status: 'active',
        zone: zones[2]._id,
        location: {
          type: 'Point',
          coordinates: zones[2].center.coordinates
        },
        threshold: {
          value: 100,
          exceeded: 125,
          unit: 'AQI'
        },
        reportedBy: users[1]._id
      },
      {
        title: 'Waste Collection Needed',
        description: 'Multiple waste bins at capacity',
        type: 'waste',
        severity: 'medium',
        status: 'acknowledged',
        zone: zones[1]._id,
        location: {
          type: 'Point',
          coordinates: zones[1].center.coordinates
        },
        threshold: {
          value: 85,
          exceeded: 95,
          unit: '%'
        },
        reportedBy: users[2]._id,
        assignedTo: users[1]._id,
        acknowledgedAt: new Date()
      }
    ];

    await Alert.insertMany(alerts);
    console.log('✅ Created alerts');

    console.log('🎉 Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Admin: admin@smartcity.com / password123');
    console.log('Officer: officer@smartcity.com / password123');
    console.log('Citizen: citizen@smartcity.com / password123');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

export default seedDatabase;

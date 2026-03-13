import { Organization, Tag } from '@/types/db'

export const AVAILABLE_TAGS: Tag[] = [
    'BCI',
    'HCI',
    'AI',
    'Robotics',
    'Driving',
    'Clinical Research',
    'Other'
]

export const MOCK_ORGANIZATIONS: Organization[] = [
    {
        id: '1',
        name: 'Humboldt University',
        city: 'Berlin',
        type: 'institution',
        tags: ['BCI', 'Clinical Research'],
        lat: 52.5200,
        lng: 13.4050
    },
    {
        id: '2',
        name: 'Goethe University',
        city: 'Frankfurt',
        type: 'institution',
        tags: ['AI', 'HCI'],
        lat: 50.1109,
        lng: 8.6821
    },
    {
        id: '3',
        name: 'LMU Munich',
        city: 'Munich',
        type: 'institution',
        tags: ['Clinical Research', 'Other'],
        lat: 48.1351,
        lng: 11.5820
    },
    {
        id: '4',
        name: 'NeuroAI Tech',
        city: 'Hamburg',
        type: 'company',
        tags: ['AI', 'BCI'],
        lat: 53.5511,
        lng: 9.9937
    },
    {
        id: '5',
        name: 'AutoDrive Systems',
        city: 'Stuttgart',
        type: 'company',
        tags: ['Driving', 'Robotics', 'AI'],
        lat: 48.7758,
        lng: 9.1829
    },
    {
        id: '6',
        name: 'Max Planck Institute for Brain Research',
        city: 'Frankfurt',
        type: 'institution',
        tags: ['BCI', 'Clinical Research', 'AI'],
        lat: 50.1405, // slightly offset to not overlap
        lng: 8.5896
    },
    {
        id: '7',
        name: 'Charité - Universitätsmedizin',
        city: 'Berlin',
        type: 'institution',
        tags: ['Clinical Research', 'BCI'],
        lat: 52.5260,
        lng: 13.3777
    },
    {
        id: '8',
        name: 'Cognitive Robotics Lab',
        city: 'Bremen',
        type: 'institution',
        tags: ['Robotics', 'AI', 'HCI'],
        lat: 53.0793,
        lng: 8.8017
    },
    {
        id: '9',
        name: 'BrainDynamics GmbH',
        city: 'Leipzig',
        type: 'company',
        tags: ['BCI', 'Other'],
        lat: 51.3397,
        lng: 12.3731
    },
    {
        id: '10',
        name: 'Visionary Interfaces',
        city: 'Dusseldorf',
        type: 'company',
        tags: ['HCI', 'AI'],
        lat: 51.2277,
        lng: 6.7735
    },
    {
        id: '11',
        name: 'Heidelberg University Hospital',
        city: 'Heidelberg',
        type: 'institution',
        tags: ['Clinical Research', 'AI'],
        lat: 49.3988,
        lng: 8.6724
    },
    {
        id: '12',
        name: 'Automotive Neural Solutions',
        city: 'Wolfsburg',
        type: 'company',
        tags: ['Driving', 'AI'],
        lat: 52.4227,
        lng: 10.7865
    }
]

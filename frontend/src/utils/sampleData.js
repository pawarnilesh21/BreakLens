export const sampleData = {
  title: 'User Profile API v1 vs v2',

  baseline: {
    id: 101,
    name: 'Nilesh Pawar',
    email: 'nilesh@example.com',
    balance: 5000,
    address: {
      city: 'Pune',
      country: 'India',
    },
  },

  candidate: {
    id: 101,
    fullName: 'Nilesh Pawar',
    balance: '5000',
    address: null,
  },

  requirements: [
    {
      component: 'ProfileCard',
      path: 'name',
      type: 'string',
      required: true,
    },
    {
      component: 'ProfileCard',
      path: 'email',
      type: 'string',
      required: true,
    },
    {
      component: 'Wallet',
      path: 'balance',
      type: 'number',
      required: true,
    },
    {
      component: 'AddressForm',
      path: 'address.city',
      type: 'string',
      required: true,
    },
  ],
};
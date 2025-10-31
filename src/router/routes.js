const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') }
    ]
  },

  // Redirect any unknown route to home (single-page app)
  {
    path: '/:catchAll(.*)*',
    redirect: '/'
  }
]

export default routes

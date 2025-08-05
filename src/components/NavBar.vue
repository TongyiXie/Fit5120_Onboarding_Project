<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary px-4">
    <div class="container-fluid">
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link" exact-active-class="active-link" exact>Home</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/reports" class="nav-link" exact-active-class="active-link">Reports</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/find-a-spot" class="nav-link" exact-active-class="active-link">Find A Spot</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>

<style scoped>
.active-link {
  background-color: white;
  color: #070707ff !important;
  border-radius: 4px;
  font-weight: bold;
  padding: 6px 12px;
}


.nav-link {
  color: white;
}
</style>

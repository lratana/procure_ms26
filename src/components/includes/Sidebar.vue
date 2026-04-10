<template>
    <aside class="main-sidebar sidebar-light-primary elevation-4">
        <a href="#" class="brand-link">
            <span class="brand-text font-weight-light">Procurement MS</span>
        </a>

        <div class="sidebar">
            <nav class="mt-2">
                <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu"
                    data-accordion="false">
                    <li class="nav-item">
                        <router-link to="/dashboard" class="nav-link" active-class="active">
                            <i class="nav-icon fas fa-tachometer-alt"></i>
                            <p>Dashboard</p>
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link to="/procurements" class="nav-link" active-class="active">
                            <i class="nav-icon fas fa-file-contract"></i>
                            <p>Procurements</p>
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link to="/contracts" class="nav-link" active-class="active">
                            <i class="nav-icon fas fa-file-signature"></i>
                            <p>Contracts</p>
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link to="/procurement" class="nav-link" active-class="active">
                            <i class="nav-icon fas fa-plus-circle"></i>
                            <p>Procurement</p>
                        </router-link>
                    </li>
                </ul>
            </nav>
        </div>
    </aside>
</template>

<script setup></script>

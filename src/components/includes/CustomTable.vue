<template>
  <div class="card card-primary card-outline shadow-sm">
    <div class="card-header">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h3 class="card-title mb-0">{{ title }}</h3>

        <div class="d-flex flex-wrap align-items-center gap-2">
          <div class="input-group input-group-sm table-search">
            <input v-model="filter" type="text" class="form-control" placeholder="Search..." />
            <div class="input-group-append">
              <button class="btn btn-default" type="button">
                <i class="fas fa-search"></i>
              </button>
            </div>
          </div>

          <slot name="actions"></slot>
        </div>
      </div>
    </div>

    <div class="card-body table-responsive p-0">
      <table class="table table-bordered table-hover table-head-fixed text-nowrap mb-0">
        <thead class="text-center">
          <tr v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <th v-for="header in headerGroup.headers" :key="header.id"
              :class="{ 'can-sort': header.column.getCanSort() }"
              @click="header.column.getToggleSortingHandler()?.($event)">
              <template v-if="!header.isPlaceholder">
                <FlexRender :render="header.column.columnDef.header" :props="header.getContext()" />
                <span class="sort-indicator">
                  {{ { asc: ' ↑', desc: ' ↓' }[header.column.getIsSorted()] || '' }}
                </span>
              </template>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="table.getRowModel().rows.length === 0">
            <td :colspan="columns.length" class="text-center text-muted py-4">
              No records found
            </td>
          </tr>

          <tr v-for="row in table.getRowModel().rows" :key="row.id">
            <td v-for="cell in row.getVisibleCells()" :key="cell.id"
              :class="`text-${cell.column.columnDef.meta?.align || 'center'}`">
              <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card-footer clearfix">
      <div class="row align-items-center">
        <div class="col-md text-nowrap mb-2 mb-md-0">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
              <span>
                Page {{ table.getState().pagination.pageIndex + 1 }}
                of {{ table.getPageCount() || 1 }}
                -
                {{ table.getFilteredRowModel().rows.length }} Records
              </span>
            </div>

            <div class="input-group input-group-sm page-size-group">
              <div class="input-group-prepend">
                <span class="input-group-text">Show</span>
              </div>
              <select v-model="pageSize" class="form-control">
                <option v-for="size in [5, 10, 25, 50, 100, 250]" :key="size" :value="size">
                  {{ size }}
                </option>
                <option :value="maxRows">MAX</option>
              </select>
            </div>
          </div>
        </div>

        <div class="col-md-auto">
          <div class="dataTables_paginate paging_simple_numbers">
            <ul class="pagination pagination-sm mb-0">
              <li class="paginate_button page-item" :class="{ disabled: !table.getCanPreviousPage() }">
                <a class="page-link" role="button" @click="table.setPageIndex(0)">
                  <i class="fas fa-angle-double-left"></i>
                </a>
              </li>

              <li class="paginate_button page-item" :class="{ disabled: !table.getCanPreviousPage() }">
                <a class="page-link" role="button" @click="table.previousPage()">
                  <i class="fas fa-angle-left"></i>
                </a>
              </li>

              <li v-if="pageIndex > sidePage" class="paginate_button page-item disabled">
                <span class="page-link">...</span>
              </li>

              <template v-for="index in table.getPageCount()" :key="index">
                <li v-if="index > pageIndex - sidePage && index < pageIndex + 2 + sidePage"
                  class="paginate_button page-item" :class="{ active: index - 1 === pageIndex }">
                  <a class="page-link" role="button" @click="table.setPageIndex(index - 1)">
                    {{ index }}
                  </a>
                </li>
              </template>

              <li v-if="pageIndex + 1 < table.getPageCount() - sidePage" class="paginate_button page-item disabled">
                <span class="page-link">...</span>
              </li>

              <li class="paginate_button page-item" :class="{ disabled: !table.getCanNextPage() }">
                <a class="page-link" role="button" @click="table.nextPage()">
                  <i class="fas fa-angle-right"></i>
                </a>
              </li>

              <li class="paginate_button page-item" :class="{ disabled: !table.getCanNextPage() }">
                <a class="page-link" role="button" @click="table.setPageIndex(Math.max(table.getPageCount() - 1, 0))">
                  <i class="fas fa-angle-double-right"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { replaceUnicode } from '@/utils/text.js'
import {
  FlexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable
} from '@tanstack/vue-table'

const props = defineProps({
  title: {
    type: String,
    default: 'Table'
  },
  data: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array,
    default: () => []
  },
  pageSize: {
    type: [Number, String],
    default: 10
  }
})

const filter = ref('')
const sorting = ref([])
const pageIndex = ref(0)
const pageSize = ref(props.pageSize === 'MAX' ? props.data.length || 10 : Number(props.pageSize))
const sidePage = ref(2)

const maxRows = computed(() => Math.max(props.data.length, 1))

watch(
  () => props.data.length,
  () => {
    if (props.pageSize === 'MAX') {
      pageSize.value = Math.max(props.data.length, 1)
    }
    pageIndex.value = 0
  }
)

watch(
  () => props.pageSize,
  (value) => {
    pageSize.value = value === 'MAX' ? Math.max(props.data.length, 1) : Number(value)
    pageIndex.value = 0
  }
)

watch(pageSize, () => {
  pageIndex.value = 0
})

const table = useVueTable({
  get data() {
    return props.data
  },
  get columns() {
    return props.columns
  },
  state: {
    get sorting() {
      return sorting.value
    },
    get globalFilter() {
      return replaceUnicode(filter.value)
    },
    get pagination() {
      return {
        pageIndex: pageIndex.value,
        pageSize: pageSize.value
      }
    }
  },
  onSortingChange: (updaterOrValue) => {
    sorting.value =
      typeof updaterOrValue === 'function'
        ? updaterOrValue(sorting.value)
        : updaterOrValue
  },
  onPaginationChange: (updaterOrValue) => {
    const next =
      typeof updaterOrValue === 'function'
        ? updaterOrValue({
          pageIndex: pageIndex.value,
          pageSize: pageSize.value
        })
        : updaterOrValue

    pageIndex.value = next.pageIndex
    pageSize.value = next.pageSize
  },
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel()
})
</script>

<style scoped>
.can-sort {
  cursor: pointer;
  user-select: none;
}

.sort-indicator {
  font-weight: 700;
}

.table-search {
  min-width: 220px;
}

.page-size-group {
  width: 120px;
}

.table td,
.table th {
  vertical-align: middle;
}

.page-link {
  cursor: pointer;
}

.gap-2 {
  gap: 0.5rem;
}
</style>
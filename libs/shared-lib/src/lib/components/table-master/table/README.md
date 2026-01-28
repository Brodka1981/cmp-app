# TABLE

## Getting started

[Ngx-datatable](https://swimlane.gitbook.io/ngx-datatable/)

## Fields Input

- ### `rows` -> type:any

```
Example:

[
   {
      "id":"id1",
      "date":"2022-09-01T17:25:05.051628+02:00",
      "service":"RAM - W M Ware",
      "consumption":"Orario",
      "chargeValue":439.721123925957
   },
   {
      "id":"id2",
      "date":"2022-09-01T17:25:05.051791+02:00",
      "service":"CPU - HperV",
      "consumption":"Orario",
      "chargeValue":990.755357438118
   }
]
```

- ### `columns` -> type:any

```
Example:

[
  {
    label: 'CONSUMPTION.TABLE.RESOURCE',
    flexGrow: 2,
    key: 'date',
    sort: true,
    type: 'default'
  },
  {
    label: 'CONSUMPTION.TABLE.SERVICE',
    flexGrow: 2,
    key: 'service',
    sort: false,
    type: 'default'
  },
];
```

N.B Creare eventuali `type` ad hoc per gestire/visualizzare altre funzionalità
Es: `type:link` -> Action cliccabile, scatena `handleColumnAction`

- ### `page` -> type:any

```
class PageModel {
  //The number of elements in the page
  size = 0;
  //The total number of elements
  totalElements = 0;
  //The total number of pages
  totalPages = 0;
  //The current page number
  pageNumber = 0;
}
```

- ### `footerHeight` -> type: number
  #### N.B Se popolata mostra il footer.
- ### `externalPaging` -> type:any
  #### N.B Se true => Paginazione ServerSide.
- ### `columnMode` -> type: string

```
ColumnMode {
standard = "standard",
flex = "flex",
force = "force"
}
```

- ### `selectionType` -> type: string

```
SelectionType {
single = "single",
multi = "multi",
multiClick = "multiClick",
cell = "cell",
checkbox = "checkbox"
}
```

- ### `loading` -> type: boolean
- ### `sortType` -> type: string

```
SortType {
    single = "single",
    multi = "multi"
}
```

- ### `externalSorting` -> type:any
- ### `readTransloco` -> type: string
- ### `headerHeight` -> type: number
- ### `classCustom` -> type: string

## Fields Output

- ### `handlePageSize`

  Ritorna la size selezionata

- ### `handleSort`

  Ritorna la sort delle colonne

- ### `handlePage`
  Ritorna le informazioni per la paginazione

```
{
  count: 2,
  pageSize: 1,
  limit: 1,
  offset: 1
}
```

- ### `handleColumnAction`
  Gestion action column. Ritorna object {column, row}


import {
  Box,
  Heading,
  Text,
  Button,
  CheckBox,
  DataTable,
  Pagination,
  Select,
  TextInput,
  Layer,
  Menu,
} from "grommet";

import { useState, type ReactNode } from "react";
import { useNotification } from "../components/Notification/NotificationContext";
import EmptyState from "../components/Emptystate/Emptystate";

const solutionsData = [
  { id: 1, name: "Hybrid Cloud Platform", category: "Cloud", status: "Healthy", owner: "Cloud Team" },
  { id: 2, name: "AI Infrastructure", category: "Artificial Intelligence", status: "Healthy", owner: "AI Team" },
  { id: 3, name: "Data Management", category: "Data", status: "Warning", owner: "Data Team" },
  { id: 4, name: "IT Operations", category: "Operations", status: "Healthy", owner: "IT Team" },
  { id: 5, name: "Private Cloud", category: "Cloud", status: "Critical", owner: "Cloud Team" },
  { id: 6, name: "Enterprise Storage", category: "Storage", status: "Healthy", owner: "Infrastructure Team" },
  { id: 7, name: "Edge Computing", category: "Compute", status: "Warning", owner: "Network Team" },
  { id: 8, name: "Cloud Security", category: "Security", status: "Healthy", owner: "Security Team" },
];

type SolutionRow = (typeof solutionsData)[number];

type SolutionColumn = "name" | "category" | "status" | "owner";

const defaultColumnOrder: SolutionColumn[] = [
  "name",
  "category",
  "status",
  "owner",
];

const SolutionsPage = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const [showFilters, setShowFilters] = useState(false);
  const [showColumns, setShowColumns] = useState(false);

  // Applied filters
  const [selectedName, setSelectedName] = useState("All");
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOwners, setSelectedOwners] = useState<string[]>([]);

  // Temporary filter values
  const [pendingName, setPendingName] = useState("All");
  const [pendingStatuses, setPendingStatuses] = useState<string[]>([]);
  const [pendingCategories, setPendingCategories] = useState<string[]>([]);
  const [pendingOwners, setPendingOwners] = useState<string[]>([]);

  const { showNotification } = useNotification();

  // Column customization
  const [visibleColumns, setVisibleColumns] =
    useState<SolutionColumn[]>(defaultColumnOrder);

  const [columnOrder, setColumnOrder] =
    useState<SolutionColumn[]>(defaultColumnOrder);

  const statuses = ["Healthy", "Warning", "Critical"];

  const categories = [
    ...new Set(solutionsData.map((item) => item.category)),
  ];

  const owners = [
    ...new Set(solutionsData.map((item) => item.owner)),
  ];

  const columnLabels: Record<SolutionColumn, string> = {
    name: "Solution Name",
    category: "Category",
    status: "Status",
    owner: "Owner",
  };

  // Filter data
  const filteredData = solutionsData.filter((item) => {
    const matchesSearch = Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesName =
      selectedName === "All" || item.name === selectedName;

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(item.status);

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category);

    const matchesOwner =
      selectedOwners.length === 0 ||
      selectedOwners.includes(item.owner);

    return (
      matchesSearch &&
      matchesName &&
      matchesStatus &&
      matchesCategory &&
      matchesOwner
    );
  });

  // Pagination
  const paginatedData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Row selection
  const allVisibleSelected =
    paginatedData.length > 0 &&
    paginatedData.every((item) => selectedRows.includes(item.id));

  const toggleAllRows = (checked: boolean) => {
    const visibleIds = paginatedData.map((item) => item.id);

    if (checked) {
      setSelectedRows((previous) => [
        ...new Set([...previous, ...visibleIds]),
      ]);
    } else {
      setSelectedRows((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    }
  };

  const toggleRow = (id: number, checked: boolean) => {
    setSelectedRows((previous) =>
      checked
        ? [...previous, id]
        : previous.filter((item) => item !== id)
    );
  };

  // Checkbox filter helper
  const toggleFilter = (
    value: string,
    current: string[],
    setter: (values: string[]) => void
  ) => {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  // Open filters with currently applied values
  const openFilters = () => {
    setPendingName(selectedName);
    setPendingStatuses([...selectedStatuses]);
    setPendingCategories([...selectedCategories]);
    setPendingOwners([...selectedOwners]);
    setShowFilters(true);
  };

  // Apply filters
  const applyFilters = () => {
    setSelectedName(pendingName);
    setSelectedStatuses([...pendingStatuses]);
    setSelectedCategories([...pendingCategories]);
    setSelectedOwners([...pendingOwners]);

    setSelectedRows([]);
    setCurrentPage(1);
    setShowFilters(false);
  };

  // Clear temporary filters
  const clearFilters = () => {
    setPendingName("All");
    setPendingStatuses([]);
    setPendingCategories([]);
    setPendingOwners([]);
  };

  // Reset applied filters
  const resetAppliedFilters = () => {
    setSelectedName("All");
    setSelectedStatuses([]);
    setSelectedCategories([]);
    setSelectedOwners([]);
    setSearch("");
    setSelectedRows([]);
    setCurrentPage(1);
  };

  // Column definitions
  const columnDefinitions: Record<
    SolutionColumn,
    {
      property: SolutionColumn;
      header: ReactNode;
      render: (item: SolutionRow) => ReactNode;
    }
  > = {
    name: {
      property: "name",
      header: <Text size="small" weight="bold">Solution Name</Text>,
      render: (item) => (
        <Text size="small" weight="bold">{item.name}</Text>
      ),
    },
    category: {
      property: "category",
      header: <Text size="small" weight="bold">Category</Text>,
      render: (item) => (
        <Text size="small">{item.category}</Text>
      ),
    },
    status: {
      property: "status",
      header: <Text size="small" weight="bold">Status</Text>,
      render: (item) => (
        <Text
          size="small"
          weight="bold"
          color={
            item.status === "Healthy"
              ? "status-ok"
              : item.status === "Warning"
                ? "status-warning"
                : "status-critical"
          }
        >
          {item.status}
        </Text>
      ),
    },
    owner: {
      property: "owner",
      header: <Text size="small" weight="bold">Owner</Text>,
      render: (item) => (
        <Text size="small">{item.owner}</Text>
      ),
    },
  };

  const columns = [
    {
      property: "id",
      header: (
        <CheckBox
          checked={allVisibleSelected}
          onChange={(event) => toggleAllRows(event.target.checked)}
        />
      ),
      render: (item: SolutionRow) => (
        <CheckBox
          checked={selectedRows.includes(item.id)}
          onChange={(event) =>
            toggleRow(item.id, event.target.checked)
          }
        />
      ),
    },
    ...columnOrder
      .filter((column) => visibleColumns.includes(column))
      .map((column) => columnDefinitions[column]),
  ];

  // Move columns
  const moveColumn = (
    index: number,
    direction: "up" | "down"
  ) => {
    setColumnOrder((previous) => {
      const updated = [...previous];
      const target = direction === "up" ? index - 1 : index + 1;

      if (target < 0 || target >= updated.length) {
        return previous;
      }

      [updated[index], updated[target]] =
        [updated[target], updated[index]];

      return updated;
    });
  };

  const resetColumns = () => {
    setColumnOrder(defaultColumnOrder);
    setVisibleColumns(defaultColumnOrder);
  };

  // Actions
  const clearSelection = () => {
    setSelectedRows([]);
  };

  // Export selected solutions
  const exportSelected = () => {
    const selected = solutionsData.filter((item) =>
      selectedRows.includes(item.id)
    );

    if (selected.length === 0) return;

    const csvRows = [
      ["Solution Name", "Category", "Status", "Owner"],
      ...selected.map((item) => [
        item.name,
        item.category,
        item.status,
        item.owner,
      ]),
    ];

    const csv = csvRows
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hpe-greenlake-solutions.csv";
    link.click();

    URL.revokeObjectURL(url);

    showNotification({
      title: "Export successful",
      message: `${selected.length} solutions exported successfully.`,
      status: "normal",
    });
  };

  return (
    <>
      <Box gap="medium" width="100%">
        <Box
          background="white"
          round="medium"
          elevation="small"
          pad="medium"
          gap="medium"
          width="100%"
        >
          {/* Table heading */}
          <Box
            direction="row"
            align="center"
            justify="between"
            wrap
            gap="small"
          >
            <Box gap="xsmall">
              <Heading level={3} size="small" margin="none">
                Solutions
              </Heading>

              <Text size="xsmall" color="dark-3">
                Manage your solution inventory.
              </Text>
            </Box>

            <Menu
              label={
                <Button
                  label="Actions"
                  secondary
                  size="small"
                  disabled={selectedRows.length === 0}
                />
              }
              items={[
                {
                  label: "Export selected",
                  onClick: exportSelected,
                },
                {
                  label: "Clear selection",
                  onClick: clearSelection,
                },
              ]}
            />
          </Box>

          {/* Toolbar */}
          <Box
            direction="row"
            align="center"
            gap="small"
            wrap
          >
            <Box flex="grow" width={{ min: "180px" }}>
              <TextInput
                placeholder="Search solutions..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />
            </Box>

            <Button
              label="Filters"
              secondary
              size="small"
              onClick={openFilters}
            />

            <Button
              label="Columns"
              secondary
              size="small"
              onClick={() => setShowColumns(true)}
            />
          </Box>

          {/* Record count and selection */}
          <Box
            direction="row"
            justify="between"
            align="center"
            wrap
          >
            <Text size="small" color="dark-3">
              {filteredData.length} items
            </Text>

            {selectedRows.length > 0 && (
              <Text size="small" color="brand" weight="bold">
                {selectedRows.length} selected
              </Text>
            )}
          </Box>

          {/* Table, single pagination and empty state */}
          {filteredData.length > 0 ? (
            <>
              <Box overflow="auto">
                <DataTable
                  columns={columns}
                  data={paginatedData}
                  primaryKey="id"
                  sortable
                  fill="horizontal"
                />
              </Box>

              <Box
                direction="row"
                justify="end"
                align="center"
                pad={{ top: "small" }}
              >
                <Pagination
                  numberItems={filteredData.length}
                  page={currentPage}
                  step={rowsPerPage}
                  size="small"
                  summary
                  onChange={({ page }) => setCurrentPage(page)}
                />
              </Box>
            </>
          ) : (
            <EmptyState
              type="search"
              title="No solutions found"
              description="We couldn't find any solutions matching your search or filters."
              actionLabel="Clear filters"
              onAction={resetAppliedFilters}
            />
          )}
        </Box>
      </Box>

      {/* RIGHT FILTER DRAWER */}
      {showFilters && (
        <Layer
          position="right"
          full="vertical"
          modal
          onEsc={() => setShowFilters(false)}
          onClickOutside={() => setShowFilters(false)}
        >
          <Box
            width="min(420px, 100vw)"
            height="100%"
            background="white"
            pad="medium"
            direction="column"
            gap="medium"
          >
            {/* Fixed header */}
            <Box
              direction="row"
              align="center"
              justify="between"
              flex={{ shrink: 0 }}
            >
              <Heading level={2} size="small" margin="none">
                Filters
              </Heading>

              <Button
                label="✕"
                plain
                onClick={() => setShowFilters(false)}
              />
            </Box>

            {/* Scrollable filter content */}
            <Box
              flex={{ grow: 1, shrink: 1 }}
              overflow="auto"
              gap="medium"
              pad={{ right: "small" }}
            >
              {/* Name */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Name
                </Text>

                <Select
                  options={["All", ...solutionsData.map((item) => item.name)]}
                  value={pendingName}
                  onChange={({ option }) => setPendingName(option)}
                />
              </Box>

              {/* Status */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Status
                </Text>

                {statuses.map((item) => (
                  <CheckBox
                    key={item}
                    label={item}
                    checked={pendingStatuses.includes(item)}
                    onChange={() =>
                      toggleFilter(
                        item,
                        pendingStatuses,
                        setPendingStatuses
                      )
                    }
                  />
                ))}
              </Box>

              {/* Category */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Category
                </Text>

                {categories.map((item) => (
                  <CheckBox
                    key={item}
                    label={item}
                    checked={pendingCategories.includes(item)}
                    onChange={() =>
                      toggleFilter(
                        item,
                        pendingCategories,
                        setPendingCategories
                      )
                    }
                  />
                ))}
              </Box>

              {/* Owner */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Owner
                </Text>

                {owners.map((item) => (
                  <CheckBox
                    key={item}
                    label={item}
                    checked={pendingOwners.includes(item)}
                    onChange={() =>
                      toggleFilter(
                        item,
                        pendingOwners,
                        setPendingOwners
                      )
                    }
                  />
                ))}
              </Box>
            </Box>

            {/* Fixed footer */}
            <Box
              direction="row"
              gap="small"
              flex={{ shrink: 0 }}
              border={{ side: "top", color: "light-3", size: "1px" }}
              pad={{ top: "medium" }}
            >
              <Button
                label="Apply filters"
                primary
                size="small"
                onClick={applyFilters}
              />

              <Button
                label="Clear"
                secondary
                size="small"
                onClick={clearFilters}
              />
            </Box>
          </Box>
        </Layer>
      )}

      {/* RIGHT COLUMN CUSTOMIZATION DRAWER */}
      {showColumns && (
        <Layer
          position="right"
          full="vertical"
          modal
          onEsc={() => setShowColumns(false)}
          onClickOutside={() => setShowColumns(false)}
        >
          <Box
            width="min(420px, 100vw)"
            height="100%"
            pad="medium"
            gap="medium"
            background="white"
          >
            {/* Fixed header */}
            <Box
              direction="row"
              justify="between"
              align="center"
              flex={{ shrink: 0 }}
            >
              <Heading level={2} size="small" margin="none">
                Customize columns
              </Heading>

              <Button
                label="✕"
                plain
                onClick={() => setShowColumns(false)}
              />
            </Box>

            <Text size="small" color="dark-3">
              Select the columns to display and change their order.
            </Text>

            {/* Scrollable column options */}
            <Box
              flex={{ grow: 1, shrink: 1 }}
              overflow="auto"
              gap="medium"
              pad={{ right: "small" }}
            >
              {columnOrder.map((column, index) => (
                <Box
                  key={column}
                  direction="row"
                  justify="between"
                  align="center"
                  gap="small"
                >
                  <CheckBox
                    label={columnLabels[column]}
                    checked={visibleColumns.includes(column)}
                    disabled={
                      visibleColumns.length === 1 &&
                      visibleColumns.includes(column)
                    }
                    onChange={() => {
                      setVisibleColumns((previous) =>
                        previous.includes(column)
                          ? previous.filter((item) => item !== column)
                          : [...previous, column]
                      );
                    }}
                  />

                  <Box direction="row" gap="small">
                    <Button
                      label="↑"
                      plain
                      disabled={index === 0}
                      onClick={() => moveColumn(index, "up")}
                    />

                    <Button
                      label="↓"
                      plain
                      disabled={index === columnOrder.length - 1}
                      onClick={() => moveColumn(index, "down")}
                    />
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Fixed footer */}
            <Box
              direction="row"
              gap="small"
              flex={{ shrink: 0 }}
              border={{ side: "top", color: "light-3", size: "1px" }}
              pad={{ top: "medium" }}
            >
              <Button
                label="Reset"
                secondary
                size="small"
                onClick={resetColumns}
              />

              <Button
                label="Done"
                primary
                size="small"
                onClick={() => setShowColumns(false)}
              />
            </Box>
          </Box>
        </Layer>
      )}
    </>
  );
};

export default SolutionsPage;

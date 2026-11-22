
import { useState } from "react";

import {
  Grommet,
  Box,
  Heading,
  Paragraph,
  Text,
  Grid,
  Meter,
  Button,
  DataTable,
  TextInput,
  Select,
  Carousel,
} from "grommet";

import Header from "./components/Header/Header";
import MainNavigation from "./components/MainNavigation/MainNavigation";

import {
  Routes,
  Route,
} from "react-router-dom";


const theme = {
  global: {
    font: {
      family: "Arial, sans-serif",
      size: "12px",
    },
    colors: {
      brand: "#01A982",
      background: "#F5F7FA",
    },
  },
};

// Dashboard - keeping the existing design

const Dashboard = () => {
  const environments = [
    { name: "Production", status: "Healthy" },
    { name: "Development", status: "Healthy" },
    { name: "Testing", status: "Warning" },
  ];

  const metrics = [
    { name: "CPU Usage", value: 65 },
    { name: "Memory Usage", value: 78 },
    { name: "Storage Usage", value: 42 },
  ];

  return (
    <Box pad="medium" gap="medium">
      <Box gap="xsmall">
        <Text size="20px" weight="bold">
          Infrastructure Dashboard
        </Text>
        <Text size="small">
          Welcome to HPE Infrastructure Management.
        </Text>
      </Box>

      <Grid columns={["flex", "flex"]} gap="medium">
        <Box background="white" pad="medium" gap="medium">
          <Text size="16px" weight="bold">
            Environment Overview
          </Text>

          {environments.map((env) => (
            <Box
              key={env.name}
              direction="row"
              justify="between"
            >
              <Text size="small">{env.name}</Text>
              <Text
                size="small"
                weight="bold"
                color={
                  env.status === "Healthy"
                    ? "status-ok"
                    : "status-warning"
                }
              >
                {env.status}
              </Text>
            </Box>
          ))}

          <Button
            label="View Environments"
            primary
            size="small"
          />
        </Box>

        <Box background="white" pad="medium" gap="medium">
          <Text size="16px" weight="bold">
            System Status
          </Text>

          {metrics.map((metric) => (
            <Box key={metric.name} gap="xsmall">
              <Box direction="row" justify="between">
                <Text size="small">{metric.name}</Text>
                <Text size="small" weight="bold">
                  {metric.value}%
                </Text>
              </Box>

              <Meter
                values={[{ value: metric.value, color: "brand" }]}
                max={100}
                thickness="small"
              />
            </Box>
          ))}

          <Button
            label="View System Details"
            primary
            size="small"
          />
        </Box>
      </Grid>
    </Box>
  );
};


// Sample table data
const tableData = [
  { id: 1, name: "Production Server", category: "Server", status: "Healthy", owner: "Admin" },
  { id: 2, name: "Development Server", category: "Server", status: "Healthy", owner: "Developer" },
  { id: 3, name: "Storage Cluster", category: "Storage", status: "Warning", owner: "Admin" },
  { id: 4, name: "Network Gateway", category: "Network", status: "Healthy", owner: "Network Team" },
  { id: 5, name: "Backup Service", category: "Backup", status: "Critical", owner: "Operations" },
  { id: 6, name: "Test Environment", category: "Server", status: "Warning", owner: "QA Team" },
  { id: 7, name: "Database Cluster", category: "Database", status: "Healthy", owner: "Admin" },
  { id: 8, name: "Cloud Gateway", category: "Network", status: "Healthy", owner: "Network Team" },
  { id: 9, name: "Backup Storage", category: "Storage", status: "Warning", owner: "Operations" },
  { id: 10, name: "Application Server", category: "Server", status: "Healthy", owner: "Developer" },
];


const ServicesPage = () => {
  const services = [
    {
      title: "Consulting Services",
      description:
        "Get expert guidance to plan, design and optimize your IT infrastructure and cloud strategy.",
      features: [
        "IT Strategy and Planning",
        "Cloud Transformation",
        "Infrastructure Assessment",
      ],
    },
    {
      title: "Professional Services",
      description:
        "Implement and manage modern infrastructure solutions with expert technical assistance.",
      features: [
        "Infrastructure Deployment",
        "Cloud Migration",
        "Implementation and Integration",
      ],
    },
    {
      title: "Support Services",
      description:
        "Keep your IT environment running smoothly with proactive support and technical assistance.",
      features: [
        "24/7 Technical Support",
        "System Monitoring",
        "Troubleshooting and Maintenance",
      ],
    },
  ];

  return (
    <Box pad="medium" gap="medium">
      <Box gap="xsmall">
        <Heading level={2} size="small" margin="none">
          Services
        </Heading>

        <Text size="small" color="dark-3">
          Explore HPE GreenLake services for your business.
        </Text>
      </Box>

      <Carousel controls wrap>
        {services.map((service) => (
          <Box
            key={service.title}
            background="white"
            pad="medium"
            gap="medium"
            round="small"
            fill
          >
            <Text size="small" color="brand" weight="bold">
              HPE GreenLake Services
            </Text>

            <Heading level={3} size="small" margin="none">
              {service.title}
            </Heading>

            <Paragraph size="small" margin="none">
              {service.description}
            </Paragraph>

            <Box gap="small">
              <Text size="small" weight="bold">
                What we offer
              </Text>

              {service.features.map((feature) => (
                <Box
                  key={feature}
                  direction="row"
                  align="center"
                  gap="small"
                >
                  <Text color="brand">✓</Text>
                  <Text size="small">{feature}</Text>
                </Box>
              ))}
            </Box>

            <Button
              label="Learn More"
              primary
              size="small"
              alignSelf="start"
              onClick={() => console.log(service.title)}
            />
          </Box>
        ))}
      </Carousel>
    </Box>
  );
};


// Operations / Solutions table
const DataTablePage = ({ title }: { title: string }) => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredData = tableData.filter((item) => {
    const matchesSearch = Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

 
const columns = [
  {
    property: "name",
    header: <Text size="small" weight="bold">Name</Text>,
    primary: true,
    render: (item: typeof tableData[number]) => (
      <Text size="small">{item.name}</Text>
    ),
  },
  {
    property: "category",
    header: <Text size="small" weight="bold">Category</Text>,
    render: (item: typeof tableData[number]) => (
      <Text size="small">{item.category}</Text>
    ),
  },
  {
    property: "status",
    header: <Text size="small" weight="bold">Status</Text>,
    render: (item: typeof tableData[number]) => (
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
  {
    property: "owner",
    header: <Text size="small" weight="bold">Owner</Text>,
    render: (item: typeof tableData[number]) => (
      <Text size="small">{item.owner}</Text>
    ),
  },
];


  return (
    <Box pad="medium" gap="medium">
      <Heading level={2} margin="none">
        {title}
      </Heading>

      <Box background="white" pad="medium" round="medium" elevation="small" gap="medium">
        <Heading level={3} margin="none">
          {title} Details
        </Heading>

        <Grid columns={["2/3", "1/3"]} gap="medium">
          <TextInput
            placeholder="Search all records..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <Select
            placeholder="Filter by status"
            options={["All", "Healthy", "Warning", "Critical"]}
            value={status}
            onChange={({ option }) => setStatus(option)}
          />
        </Grid>

        <DataTable
          columns={columns}
          data={filteredData}
          primaryKey="id"
          sortable
          paginate
          step={5}
          fill="horizontal"
        />

        <Text size="small" color="dark-3">
          Showing {filteredData.length} records
        </Text>
      </Box>
    </Box>
  );
};

const App = () => {
  return (
    <Grommet theme={theme} full>
      <Box fill background="background">
        <Header />
        <MainNavigation />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/infrastructure" element={<Dashboard />} />
          <Route path="/operations" element={<DataTablePage title="Operations" />} />
          <Route path="/solutions" element={<DataTablePage title="Solutions" />} />
          <Route path="/services" element={<ServicesPage />} />
        </Routes>
      </Box>
    </Grommet>
  );
};

export default App;

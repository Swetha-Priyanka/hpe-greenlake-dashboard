
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  DataTable,
  FormField,
  Heading,
  Text,
  TextInput,
  Select,
  Wizard,
  Tag,
} from "grommet";
import {
  Checkmark,
  CircleInformation,
  Add,
  Search,
} from "grommet-icons";
import { useNotification } from "../components/Notification/NotificationContext";

interface DeviceFormData {
  deviceName: string;
  serialNumber: string;
  deviceType: string;
  location: string;
  connectionType: string;
  managementIp: string;
  environment: string;
}

interface RegisteredDevice extends DeviceFormData {
  id: string;
  status: string;
  registeredOn: string;
}

const initialFormData: DeviceFormData = {
  deviceName: "",
  serialNumber: "",
  deviceType: "",
  location: "",
  connectionType: "",
  managementIp: "",
  environment: "",
};

const STORAGE_KEY = "hpe-greenlake-registered-devices";

const deviceTypes = [
  "HPE ProLiant Server",
  "HPE Storage",
  "HPE Networking",
  "HPE Aruba Networking",
];

const connectionTypes = [
  "Ethernet",
  "Wi-Fi",
  "Fibre Channel",
];

const environments = [
  "Production",
  "Development",
  "Testing",
];

const ipv4Pattern =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

const DeviceOnboarding = () => {
  const [formData, setFormData] =
    useState<DeviceFormData>(initialFormData);

  const [showWizard, setShowWizard] = useState(true);
  const [searchText, setSearchText] = useState("");

  // Load registered devices from localStorage
  const [devices, setDevices] = useState<RegisteredDevice[]>(() => {
    try {
      const savedDevices = localStorage.getItem(STORAGE_KEY);
      return savedDevices ? JSON.parse(savedDevices) : [];
    } catch {
      return [];
    }
  });

  const { showNotification } = useNotification();

  // Persist registered devices
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(devices)
    );
  }, [devices]);

const handleRegisterDevice = (value: DeviceFormData) => {
  const newDevice: RegisteredDevice = {
    ...value,
    id: `${Date.now()}`,
    status: "Registered",
    registeredOn: new Date().toLocaleDateString(),
  };

  setDevices((previousDevices) => [
    ...previousDevices,
    newDevice,
  ]);

  setFormData(initialFormData);
  setShowWizard(false);

  showNotification({
    title: "Device registered successfully",
    message: `${value.deviceName} has been added to your registered devices.`,
    status: "normal",
  });
};

  const steps = [
    {
      id: "device-details",
      title: "Device details",
      description: "Enter the basic information about your device.",
      render: () => (
        <Box gap="medium">
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Device information
            </Heading>
            <Text size="small" color="text-weak">
              Provide the device identification and location details.
            </Text>
          </Box>

          <FormField
            name="deviceName"
            label="Device name"
            required
            help="Use 3–50 characters. Letters, numbers, spaces, hyphens, underscores and periods are allowed."
            validate={{
              regexp: /^[A-Za-z0-9][A-Za-z0-9 _.-]{2,49}$/,
              message: "Enter a valid device name (3–50 characters).",
            }}
          >
            <TextInput
              name="deviceName"
              placeholder="e.g. HPE-Production-Server-01"
            />
          </FormField>

          <FormField
            name="serialNumber"
            label="Serial number"
            required
            validate={{
              regexp: /^[A-Za-z0-9-]{6,30}$/,
              message: "Enter a valid serial number.",
            }}
          >
            <TextInput
              name="serialNumber"
              placeholder="Enter device serial number"
            />
          </FormField>

          <FormField
            name="deviceType"
            label="Device type"
            required
          >
            <Select
              name="deviceType"
              placeholder="Select device type"
              options={deviceTypes}
            />
          </FormField>

          <FormField
            name="location"
            label="Device location"
            required
            validate={{
              regexp: /\S+/,
              message: "Please enter the device location.",
            }}
          >
            <TextInput
              name="location"
              placeholder="e.g. Hyderabad Data Center"
            />
          </FormField>
        </Box>
      ),
    },
    {
      id: "configuration",
      title: "Connectivity & configuration",
      description: "Configure how your device connects to GreenLake.",
      render: () => (
        <Box gap="medium">
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Connection settings
            </Heading>
            <Text size="small" color="text-weak">
              Specify the connection and deployment environment.
            </Text>
          </Box>

          <FormField
            name="connectionType"
            label="Connection type"
            required
          >
            <Select
              name="connectionType"
              placeholder="Select connection type"
              options={connectionTypes}
            />
          </FormField>

          <FormField
            name="managementIp"
            label="Management IP address"
            required
            help="Enter a valid IPv4 address."
            validate={{
              regexp: ipv4Pattern,
              message: "Enter a valid IPv4 address.",
            }}
          >
            <TextInput
              name="managementIp"
              placeholder="e.g. 192.168.1.100"
            />
          </FormField>

          <FormField
            name="environment"
            label="Deployment environment"
            required
          >
            <Select
              name="environment"
              placeholder="Select environment"
              options={environments}
            />
          </FormField>

          <Box
            direction="row"
            align="center"
            gap="small"
            pad="medium"
            background="background-back"
            round="small"
          >
            <CircleInformation color="brand" />
            <Text size="small">
              Ensure the management IP is reachable from your
              organization's network before registering the device.
            </Text>
          </Box>
        </Box>
      ),
    },
    {
      id: "review",
      title: "Review & register",
      description: "Verify your information before completing registration.",
      render: () => (
        <Box gap="medium">
          <Heading level={3} size="small">
            Review device information
          </Heading>

          <Box
            border={{ color: "border", size: "1px" }}
            round="small"
            pad="medium"
            gap="small"
          >
            <Heading level={4} size="small">
              Device details
            </Heading>

            <ReviewItem label="Device name" value={formData.deviceName} />
            <ReviewItem label="Serial number" value={formData.serialNumber} />
            <ReviewItem label="Device type" value={formData.deviceType} />
            <ReviewItem label="Location" value={formData.location} />

            <Box
              border={{ side: "bottom", color: "border" }}
              margin={{ vertical: "small" }}
            />

            <Heading level={4} size="small">
              Connectivity & configuration
            </Heading>

            <ReviewItem label="Connection type" value={formData.connectionType} />
            <ReviewItem label="Management IP" value={formData.managementIp} />
            <ReviewItem label="Environment" value={formData.environment} />
          </Box>

          <Box
            background="background-back"
            pad="medium"
            round="small"
            gap="xsmall"
          >
            <Text weight="bold" size="small">
              Ready to register?
            </Text>
            <Text size="small">
              Complete the registration to add this device
              to your GreenLake device list.
            </Text>
          </Box>
        </Box>
      ),
    },
  ];

  const filteredDevices = devices.filter((device) => {
    const search = searchText.toLowerCase();

    return (
      device.deviceName.toLowerCase().includes(search) ||
      device.serialNumber.toLowerCase().includes(search) ||
      device.deviceType.toLowerCase().includes(search) ||
      device.location.toLowerCase().includes(search) ||
      device.managementIp.toLowerCase().includes(search)
    );
  });

  return (
    <Box fill="horizontal" gap="medium" pad="medium">

      {/* Page Header */}
      <Box
        direction="row"
        align="center"
        justify="between"
        wrap
        gap="small"
      >
        <Box gap="xsmall">
          <Heading level={2} size="medium">
            Device onboarding
          </Heading>
          <Text color="text-weak" size="small">
            Register and manage your infrastructure devices through HPE GreenLake.
          </Text>
        </Box>

        <Button
          label="Register new device"
          icon={<Add />}
          primary
          size="small"
          onClick={() => {
            setFormData(initialFormData);
            setShowWizard(true);
          }}
        />
      </Box>

      {/* Registration Wizard */}
      {showWizard && (
        <Box
          background="background-front"
          border={{ color: "border", size: "1px" }}
          round="small"
          pad="medium"
          gap="medium"
        >
          <Heading level={3} size="small">
            Register a device
          </Heading>

          <Wizard
            id="device-onboarding-wizard"
            title="Device registration"
            aria-label="Device onboarding"
            steps={steps}
            value={formData}
            onChange={({ value }) =>
              setFormData(value as DeviceFormData)
            }
            onComplete={({ value }) =>
              handleRegisterDevice(value as DeviceFormData)
            }
            onCancel={() => {
              setFormData(initialFormData);
              setShowWizard(false);
            }}
            showProgress="horizontal"
            clickableSteps={false}
            form
            scrollToTop
            messages={{
              previous: "Back",
              next: "Next",
              complete: "Register device",
              cancel: "Cancel",
              validationError:
                "Please correct the errors before continuing.",
            }}
          />
        </Box>
      )}

      {/* Registered Devices */}
      <Box
        background="background-front"
        border={{ color: "border", size: "1px" }}
        round="small"
        pad="medium"
        gap="medium"
      >
        <Box
          direction="row"
          align="center"
          justify="between"
          wrap
          gap="small"
        >
          <Box gap="xsmall">
            <Heading level={3} size="small">
              Registered devices
            </Heading>
            <Text color="text-weak" size="small">
              View and manage your onboarded infrastructure devices.
            </Text>
          </Box>

          <Tag
            value={`${devices.length} devices`}
            size="small"
            name="Device count"
            background="background-back"
          />
        </Box>

        {/* Search */}
        <Box width="medium">
          <TextInput
            placeholder="Search devices..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            icon={<Search />}
          />
        </Box>

        {/* Device Table */}
        {devices.length > 0 ? (
          <Box overflow="auto">
            <DataTable
              columns={[
                {
                  property: "deviceName",
                  header: "Device name",
                  primary: true,
                },
                {
                  property: "serialNumber",
                  header: "Serial number",
                },
                {
                  property: "deviceType",
                  header: "Device type",
                },
                {
                  property: "location",
                  header: "Location",
                },
                {
                  property: "managementIp",
                  header: "Management IP",
                },
                {
                  property: "environment",
                  header: "Environment",
                },
                {
                  property: "status",
                  header: "Status",
                  render: (device: RegisteredDevice) => (
                    <Tag
                      value={device.status}
                      size="small"
                      background="status-ok"
                    />
                  ),
                },
                {
                  property: "registeredOn",
                  header: "Registered on",
                },
              ]}
              data={filteredDevices}
              sortable
              step={10}
              paginate
              border={{
                body: {
                  color: "border",
                  side: "bottom",
                  size: "1px",
                },
                header: {
                  color: "border",
                  side: "bottom",
                  size: "1px",
                },
              }}
            />
          </Box>
        ) : (
          <Box
            align="center"
            justify="center"
            pad="large"
            gap="small"
          >
            <CircleInformation
              color="text-weak"
              size="large"
            />

            <Heading level={4} size="small">
              {searchText
                ? "No matching devices found"
                : "No devices registered yet"}
            </Heading>

            <Text color="text-weak" size="small" textAlign="center">
              {searchText
                ? "Try searching with a different device name or serial number."
                : "Register your first device to see it listed here."}
            </Text>

            {!searchText && (
              <Button
                label="Register your first device"
                primary
                size="small"
                onClick={() => setShowWizard(true)}
              />
            )}
          </Box>
        )}

        {devices.length > 0 && filteredDevices.length === 0 && (
          <Text color="text-weak" size="small">
            No devices match your search.
          </Text>
        )}
      </Box>
    </Box>
  );
};

interface ReviewItemProps {
  label: string;
  value: string;
}

const ReviewItem = ({ label, value }: ReviewItemProps) => (
  <Box
    direction="row"
    justify="between"
    align="center"
    gap="medium"
  >
    <Text color="text-weak" size="small">
      {label}
    </Text>
    <Text size="small">
      {value || "-"}
    </Text>
  </Box>
);

export default DeviceOnboarding;

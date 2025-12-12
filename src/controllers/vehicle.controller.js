const prisma = require('../prisma');
//controller functions for vehicle routes

//GET /vehicles
exports.getAllVehicles = async (req, res) => {
  try {
    const vehicles = await prisma.vehicle.findMany();

    res.json({
      status: 'success',
      message: 'Vehicles retrieved successfully',
      data: vehicles,
    });
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicles' },
    });
  }
};


// GET /vehicles/:id
exports.getVehicleById = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!vehicle) {
      return res.status(404).json({
        status: 'error',
        message: 'vehicle not found',
      });
    }

    res.json({
      status: 'success',
      message: 'Vehicle retrieved successfully',
      data: vehicle,
    });
  } catch (error) {
    console.error('Error fetching Vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicle' },
    });
  }
};

// POST /vehicles
exports.createVehicle = async (req, res) => {
  const { plateNumber, brand, model, vehicleType, capacity } = req.body;

  if (!plateNumber || typeof capacity !== 'number') {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid request body',
      error: {
        detail: 'name is required and capacity must be a number',
      },
    });
  }

  try {
    const newVehicle = await prisma.vehicle.create({
      data: {
        plateNumber,
        brand,
        model,
        vehicleType,
        capacity,
      },
    });

    res.status(201).json({
      status: 'success',
      message: 'Vehicle created successfully',
      data: newVehicle,
    });
  } catch (error) {
    console.error('Error creating room:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to create vehicle' },
    });
  }
};

//PUT /vehicles
exports.updateVehicle = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);
  const { plateNumber, brand, model, vehicleType, capacity } = req.body;

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const updatedVehicle = await prisma.vehicle.update({
      where: { id: vehicleId },
      data: {
        plateNumber: plateNumber ?? undefined,
        brand: brand ?? undefined,
        model: model ?? undefined,
        vehicleType: vehicleType ?? undefined,
        capacity: capacity ?? undefined,
      },
    });

    res.json({
      status: 'success',
      message: 'Vehicle updated successfully',
      data: updatedVehicle,
    });
  } catch (error) {
    console.error('Error updating vehicle:', error);

    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'Vehicle not found',
      });
    }

    if (error.code === 'P2002') {
      return res.status(400).json({
        status: 'error',
        message: 'Email already exists',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to update vehicle' },
    });
  }
};

exports.deleteVehicle = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const deletedVehicle = await prisma.vehicle.delete({
      where: { id: vehicleId },
    });

    res.json({
      status: 'success',
      message: 'Vehicle deleted successfully',
      data: deletedVehicle,
    });
  } catch (error) {
    console.error('Error deleting vehicle:', error);

    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'Vehicle not found',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to delete vehicle' },
    });
  }
};
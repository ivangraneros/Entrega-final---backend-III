import { mockUsers, mockPets, mockAdoptionsDB } from '../mock/adoption.mock.js';

const getAllAdoptions = async (req, res) => {
    res.send({ status: 'success', payload: mockAdoptionsDB });
};

const getAdoptionById = async (req, res) => {
    const { aid } = req.params;
    
    
    if (!/^[0-9a-fA-F]{24}$/.test(aid)) {
        return res.status(400).send({ status: 'error', error: 'Format id invalid' });
    }

    const adoption = mockAdoptionsDB.find(a => a._id === aid);
    if (!adoption) return res.status(404).send({ status: 'error', error: 'Adoption not found' });
    
    res.send({ status: 'success', payload: adoption });
};

const createAdoption = async (req, res) => {
    const { uid, pid } = req.params;

    const user = mockUsers[uid];
    const pet = mockPets[pid];

    if (!user) return res.status(404).send({ status: 'error', error: 'User not found' });
    if (!pet) return res.status(404).send({ status: 'error', error: 'Pet not found' });
    if (pet.adopted) return res.status(400).send({ status: 'error', error: 'Pet is already adopted' });

    
    const newAdoption = {
        _id: '60d078691f31d42858ef9c44',
        owner: uid,
        pet: pid
    };

    mockAdoptionsDB.push(newAdoption);
    res.status(201).send({ status: 'success', payload: newAdoption });
};

export default {
    getAllAdoptions,
    getAdoptionById,
    createAdoption
};
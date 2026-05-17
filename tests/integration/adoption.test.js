import request from 'supertest';
import { expect } from 'chai';
import app from '../../src/app.js'; 

describe('Suite de Tests Funcionales - Adoption Router', () => {
    let testAdoptionId;
    const nonExistentId = '60d078691f31d42858ef9c71'; 
    const invalidId = '123-id-invalido';

    // ==========================================
    
    describe('GET /api/adoptions', () => {
        it('Debería retornar un estado 200 y un array con todas las adopciones', async () => {
            const response = await request(app)
                .get('/api/adoptions')
                .expect(200);

            expect(response.body).to.have.property('status', 'success');
            expect(response.body.payload).to.be.an('array');
        });
    });

    // ==========================================
    describe('POST /api/adoptions/:uid/:pid', () => {
        it('Debería crear una adopción exitosamente si el usuario y la mascota existen', async () => {
            
            const fakeUserId = '60d078691f31d42858ef9c22'; 
            const fakePetId = '60d078691f31d42858ef9c33';

            const response = await request(app)
                .post(`/api/adoptions/${fakeUserId}/${fakePetId}`)
                .expect(201);

            expect(response.body).to.have.property('status', 'success');
            expect(response.body.payload).to.have.property('_id');
            
            
            testAdoptionId = response.body.payload._id;
        });

        it('Debería retornar un error 404 si el usuario no existe', async () => {
            const fakePetId = '60d078691f31d42858ef9c33';
            
            const response = await request(app)
                .post(`/api/adoptions/${nonExistentId}/${fakePetId}`)
                .expect(404);

            expect(response.body).to.have.property('status', 'error');
        });

        it('Debería retornar un error 400 si la mascota ya está adoptada', async () => {
            const fakeUserId = '60d078691f31d42858ef9c22';
            const alreadyAdoptedPetId = '60d078691f31d42858ef9c99'; 

            const response = await request(app)
                .post(`/api/adoptions/${fakeUserId}/${alreadyAdoptedPetId}`)
                .expect(400);

            expect(response.body).to.have.property('status', 'error');
        });
    });


    describe('GET /api/adoptions/:aid', () => {
        it('Debería obtener una adopción específica por su ID', async () => {
            
            const idToSearch = testAdoptionId || '60d078691f31d42858ef9c44';

            const response = await request(app)
                .get(`/api/adoptions/${idToSearch}`)
                .expect(200);

            expect(response.body).to.have.property('status', 'success');
            expect(response.body.payload._id).to.equal(idToSearch);
        });

        it('Debería retornar 404 si el ID de la adopción no existe', async () => {
            const response = await request(app)
                .get(`/api/adoptions/${nonExistentId}`)
                .expect(404);

            expect(response.body).to.have.property('status', 'error');
        });

        it('Debería retornar 400 si el formato del ID de adopción es inválido', async () => {
            const response = await request(app)
                .get(`/api/adoptions/${invalidId}`)
                .expect(400);

            expect(response.body).to.have.property('status', 'error');
        });
    });
});
import http from 'http'
import { Router } from './utils/router.js'

const router = new Router()

// Create a route into routes array for testing...
// handler is a passed callback function that is stored with a created route object and runned when the path is true.
router.get('/users', (req, res) => {
    res.end("Users List");
});

router.post('/user', (req, res) => {
    res.end('Add a new user');
})

router.get('/user/:id', (req, res) => {
    res.end('a user with id: ' + req.params.id);
})

const server = http.createServer((req, res) => {
    router.handle(req, res);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
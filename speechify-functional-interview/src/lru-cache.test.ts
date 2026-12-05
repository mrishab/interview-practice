import { createLRUCacheProvider } from '../src/lru-cache.js'

// Interview exercise: intentionally unimplemented — candidates implement these.
// Marked pending so CI stays green; see AGENTS.md.

describe('LRUCache has', () => {
  it.todo('should return false for non-existent key and true for existing')
  it.todo('should return false for evicted key')
  it.todo('should return false for expired key')
  it.todo('should return true for multiple existing keys')
  it.todo('should return true for key with TTL extended')
})

describe('LRUCache get', () => {
  it.todo('should return undefined for non-existent key and a value for existing')
  it.todo('should return undefined for evicted key')
  it.todo('should return undefined for expired key')
  it.todo('should return value for multiple existing keys')
  it.todo('should return value for key with TTL extended')
})

describe('LRUCache set', () => {
  it.todo('should set record in cache')
  it.todo('should overwrite previous record in cache with the same key')
  it.todo('should overwrite previous record in cache with the same key and extend the TTL')
  it.todo('should set record while evicting least recently used')
  it.todo('should take `get` operation into account while evicting least recently used')
  it.todo('should take `has` operation into account while evicting least recently used')
  it.todo('should take `set` operation into account while evicting least recently used')
  it.todo('should set record without evicting least recently used while TTL is reached')
})

describe('Arbitrary operations', () => {
  it.todo('should behave correctly')
})

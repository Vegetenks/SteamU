# Offline security tests

Requires Python 3.10+ and the Python standard library. Run from the repository root:

```sh
python3 -m unittest discover -s tests/security -v
```

The tests import the shipped Python modules and use dummy keys derived from fixed hashes.
All downloads are mocked. Coverage includes update signatures and altered metadata, channel selection,
root thresholds, revocation after one or two signing key compromises, replay and rollback rejection,
corrupt local policies, and interrupted atomic writes.

These tests do not audit cryptographic primitives, operating system integrity, transport security,
installation behavior, or the custody and recovery of real private keys. They do not contact any service.

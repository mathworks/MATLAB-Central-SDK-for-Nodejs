import MathworksCommunity from '../../src/index.js'
import {expect} from 'expect';

describe('SearchResults', function() {
  let instance = new MathworksCommunity.SearchResults();
      it('should create an instance of SearchResults', function() {
        expect(instance).toBeInstanceOf(MathworksCommunity.SearchResults);
      });

      it('should have the property items (base name: "items")', function() {
        // TODO: update the code to test the property items
        expect(instance).toHaveProperty('items');
        // expect(instance.items).to.be(expectedValueLiteral);
      });

      it('should have the property totalFound (base name: "total_found")', function() {
        // TODO: update the code to test the property totalFound
        expect(instance).toHaveProperty('totalFound');
        // expect(instance.totalFound).to.be(expectedValueLiteral);
      });

      it('should have the property hasMore (base name: "has_more")', function() {
        // TODO: update the code to test the property hasMore
        expect(instance).toHaveProperty('hasMore');
        // expect(instance.hasMore).to.be(expectedValueLiteral);
      });

      describe('constructFromObject', function() {
        it('maps each topic scope to its model', function() {
          const results = MathworksCommunity.SearchResults.constructFromObject({
            items: [
              { artifact_type: 'topic', scope: 'community-highlights', title: 'h' },
              { artifact_type: 'topic', scope: 'community-contests', title: 'c' },
              { artifact_type: 'topic', scope: 'discussions', title: 'd' },
            ],
          });
          expect(results.items[0]).toBeInstanceOf(MathworksCommunity.CommunityHighlight);
          expect(results.items[1]).toBeInstanceOf(MathworksCommunity.CommunityContest);
          expect(results.items[2]).toBeInstanceOf(MathworksCommunity.Discussion);
        });

        it('does not throw on a topic with an unrecognized scope', function() {
          const build = () => MathworksCommunity.SearchResults.constructFromObject({
            items: [
              { artifact_type: 'question', title: 'q' },
              { artifact_type: 'topic', scope: 'some-future-scope', title: 't' },
            ],
            total_found: 2,
          });
          expect(build).not.toThrow();
          const results = build();
          expect(results.items[0]).toBeInstanceOf(MathworksCommunity.Question);
          expect(results.totalFound).toEqual(2);
        });
      });

});

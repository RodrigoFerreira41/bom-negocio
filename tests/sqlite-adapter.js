import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export class TestD1 {
  constructor(){this.db=new DatabaseSync(':memory:');this.db.exec(readFileSync(new URL('../migrations/0001_accounts.sql',import.meta.url),'utf8'));}
  prepare(sql){const db=this.db;let values=[];return {bind(...args){values=args;return this;},async first(){return db.prepare(sql).get(...values)||null;},async all(){return {results:db.prepare(sql).all(...values),success:true};},async run(){const result=db.prepare(sql).run(...values);return {success:true,meta:{changes:Number(result.changes)}};}};}
  async batch(items){this.db.exec('BEGIN IMMEDIATE');try{const results=[];for(const item of items)results.push(await item.run());this.db.exec('COMMIT');return results;}catch(error){this.db.exec('ROLLBACK');throw error;}}
}

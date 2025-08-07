<template>
  <div>
    <h1>Port Fo</h1>
  </div>
  <div>
    <table>
      <tr>
        <th>Title</th>
        <th>Quantity</th>
        <th>Price</th>
      </tr>
      <tr v-for="(port, index) in portfo" :key="index">
        <td>{{ port.insId }}</td>
        <td>{{ port.quantity }}</td>
        <td>{{ port.price }}</td>
      </tr>
    </table>
  </div>
  <button class="btn" @click="portfo1">Portfo 1</button>
  <button class="btn" @click="portfo2">Portfo 2</button>
  <button class="btn" @click="MWs">Mw</button>
</template>

<script>
import Portfo1 from "@/assets/portfo1.json";
import Portfo2 from "@/assets/portfo2.json";
import Mws from "@/assets/mws.json";
export default {
  props: {
    pricebj: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      mws: { ...Mws },
      portfo: [],
      MWsfunction: false,
    };
  },
  watch: {
    pricebj: {
      handler(newPrices) {
        newPrices.forEach((priceData) => {
          const target = this.portfo.find(
            (p) => p.insId === priceData.instrument
          );
          if (this.MWsfunction == true) {
            for (let i in this.mws) {
              for (let j in priceData) {
                if (j != "price") {
                  if (priceData[j] == [i]) {
                    priceData[j] = this.mws[i].name;
                    }
                }
                }
            }
          }
          if (target) {
            target.price = priceData.price;
          }
        });
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    MWs() {
      this.MWsfunction = true;
      for (let i in this.mws) {
        for (let j in this.portfo) {
          if ([i] == this.portfo[j].insId) {
            this.portfo[j].insId = this.mws[i].name;
          }
        }
      }
    },
    portfo1() {
      const seen = new Set();
      this.portfo.push(...Portfo1);
      if (this.MWsfunction == true) {
        this.MWs();
      }

      const filterPortfo = this.portfo.filter((item) => {
        if (seen.has(item.insId)) {
          return false;
        } else {
          seen.add(item.insId);
          return true;
        }
      });

      this.portfo = filterPortfo;
    },
    portfo2() {
      const seen = new Set();
      this.portfo.push(...Portfo2);
      if (this.MWsfunction == true) {
        this.MWs();
      }
      const filterPortfo = this.portfo.filter((item) => {
        if (seen.has(item.insId)) {
          return false;
        } else {
          seen.add(item.insId);
          return true;
        }
      });

      this.portfo = filterPortfo;
    },
  },
};
</script>

<style scoped>
table {
  font-family: arial, sans-serif;
  border-collapse: collapse;
  width: 100%;
}

td,
th {
  border: 1px solid #dddddd;
  text-align: left;
  padding: 8px;
}

tr:nth-child(even) {
  background-color: #dddddd;
}
.btn {
  background-color: #4caf50; /* Green */
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
  border-radius: 8px;
  border: none;
}
.btn:hover {
  background-color: #45a049;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
}
</style>
